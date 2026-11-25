"use client";

import { toast } from "sonner";
import { toApiError } from "@/lib/api/errors";
import { useJobsStore, type TrackedJob } from "@/stores/jobs-store";
import { JobCard } from "./job-card";
import { useRefreshJob } from "./use-refresh-job";
import { useStartDownload } from "./use-start-download";

/** A JobCard wired to the store, polling refresh and retry. Used on Home and Downloads. */
export function LiveJobCard({ job }: { job: TrackedJob }) {
  const removeJob = useJobsStore((s) => s.removeJob);
  const start = useStartDownload();
  const { refresh, refreshing } = useRefreshJob(job.key);

  // Retry only what failed when the job finished with partial results.
  const failedIds = new Set((job.result?.results ?? []).filter((r) => r.status !== "success").map((r) => r.id));
  const videos = job.state === "completed" && failedIds.size > 0 ? job.videos.filter((v) => failedIds.has(v.id)) : job.videos;

  return (
    <JobCard
      job={job}
      refreshing={refreshing}
      retrying={start.isPending}
      onRefresh={refresh}
      onRemove={() => removeJob(job.key)}
      onRetry={() =>
        start.mutate(
          { videos: videos.length ? videos : job.videos, path: job.path, label: job.label },
          { onSuccess: () => removeJob(job.key), onError: (e) => toast.error(toApiError(e).userMessage) },
        )
      }
    />
  );
}
