"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useJobStatus } from "@/hooks/useJobStatus";
import { normalizeJobState } from "@/lib/job/job.helpers";
import { useAppStore } from "@/stores/appStore";
import { isActiveJob, type TrackedJob } from "../download.slice";
import { getDownloadStatus } from "../download.api";

function JobPoller({ job }: { job: TrackedJob }) {
  const updateJob = useAppStore((s) => s.updateJob);
  const qc = useQueryClient();

  const { query, error } = useJobStatus(["download", job.key], ({ signal }) =>
    getDownloadStatus(job.id, job.statusUrl, signal),
  );

  useEffect(() => {
    const d = query.data;
    if (!d) return;
    const state = normalizeJobState(d.state);
    const input = d.data ?? {};
    updateJob(job.key, {
      // The job object echoes its input payload; use it to repair anything we lost locally.
      path: typeof input.path === "string" ? input.path : job.path,
      state,
      progress: d.progress,
      failedReason: d.failedReason ?? undefined,
      result: d.result ?? undefined,
    });
    if (state === "completed") {
      toast.success(`Saved to ${job.path}`);
      void qc.invalidateQueries({ queryKey: ["history"] });
    }
    if (state === "failed") toast.error(`Couldn't save ${job.label}`);
  }, [query.data]);

  useEffect(() => {
    if (!error) return;
    updateJob(job.key, {
      state: "failed",
      failedReason:
        error.status === 404
          ? "The server no longer has this job."
          : error.userMessage,
    });
    toast.error(`Lost track of ${job.label}`);
  }, [error]);

  return null;
}

/** Mounted once. Resumes polling for unfinished jobs, including after a page reload. */
export function JobsWatcher() {
  const jobs = useAppStore((s) => s.jobs);
  const hydrated = useAppStore((s) => s.hydrated);
  if (!hydrated) return null;
  return jobs
    .filter(isActiveJob)
    .map((job) => <JobPoller key={job.key} job={job} />);
}
