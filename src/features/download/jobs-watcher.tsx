"use client";

import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ApiError, toApiError } from "@/lib/api/errors";
import { isTerminal, normalizeJobState } from "@/lib/api/schemas";
import { getDownloadStatus } from "@/lib/api/youtube";
import {
  isActiveJob,
  useJobsStore,
  type TrackedJob,
} from "@/stores/jobs-store";

function JobPoller({ job }: { job: TrackedJob }) {
  const updateJob = useJobsStore((s) => s.updateJob);
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ["download", job.key],
    queryFn: ({ signal }) => getDownloadStatus(job.id, job.statusUrl, signal),
    retry: (count, e) => {
      if (e instanceof ApiError) {
        if (e.status === 404 && count < 5) return true;
        return e.retryable && count < 5;
      }
      return false;
    },
    refetchInterval: (q) => {
      if (q.state.status === "error") return false;
      const d = q.state.data;
      return d && isTerminal(normalizeJobState(d.state)) ? false : 2_000;
    },
  });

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.data]);

  useEffect(() => {
    if (!query.error) return;
    const e = toApiError(query.error);
    updateJob(job.key, {
      state: "failed",
      failedReason:
        e.status === 404 ? "The server no longer has this job." : e.userMessage,
    });
    toast.error(`Lost track of ${job.label}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.error]);

  return null;
}

/** Mounted once. Resumes polling for unfinished jobs, including after a page reload. */
export function JobsWatcher() {
  const jobs = useJobsStore((s) => s.jobs);
  const hydrated = useJobsStore((s) => s.hydrated);
  if (!hydrated) return null;
  return jobs
    .filter(isActiveJob)
    .map((job) => <JobPoller key={job.key} job={job} />);
}
