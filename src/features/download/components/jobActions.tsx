"use client";

import { toast } from "sonner";
import { toApiError } from "@/lib/api/errors";
import { useAppStore } from "@/stores/appStore";
import { JobCard } from "./jobCard";
import { useStartDownload } from "../hooks/useStartDownload";
import type { LiveJobCardProps } from "../download.types";

/** A JobCard wired to the store, polling refresh and retry. Used on Home and Downloads. */
export function LiveJobCard({ job }: LiveJobCardProps) {
  const removeJob = useAppStore((s) => s.removeJob);
  const start = useStartDownload();

  // Retry only what failed when the job finished with partial results.
  const failedIds = new Set(
    (job.result?.results ?? [])
      .filter((r) => r.status !== "success" && r.status !== "skipped")
      .map((r) => r.id),
  );
  const videos =
    job.state === "completed" && failedIds.size > 0
      ? job.videos.filter((v) => failedIds.has(v.id))
      : job.videos;

  return (
    <JobCard
      job={job}
      retrying={start.isPending}
      onRemove={() => removeJob(job.key)}
      onRetry={() =>
        start.mutate(
          {
            videos: videos.length ? videos : job.videos,
            path: job.path,
            label: job.label,
          },
          {
            onSuccess: () => removeJob(job.key),
            onError: (e) => toast.error(toApiError(e).userMessage),
          },
        )
      }
    />
  );
}
