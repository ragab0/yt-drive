"use client";

import { useMutation } from "@tanstack/react-query";
import { ApiError } from "@/lib/api/errors";
import type { DownloadVideo } from "@/lib/api/schemas";
import { startDownload } from "@/lib/api/youtube";
import { useJobsStore } from "@/stores/jobs-store";

type Vars = { videos: DownloadVideo[]; path: string; label: string };

/** Starts a download job and starts tracking it. Resolves with the local job key. */
export function useStartDownload() {
  const addJob = useJobsStore((s) => s.addJob);
  const rememberPath = useJobsStore((s) => s.rememberPath);

  return useMutation({
    mutationFn: async (v: Vars) => {
      // Body shape: { videos: [{ id, title, url }], path }
      const created = await startDownload({ videos: v.videos, path: v.path });
      rememberPath(v.path);
      return addJob({
        id: created.jobId,
        statusUrl: created.statusUrl,
        label: v.label,
        videos: v.videos,
        path: v.path,
        createdAt: Date.now(),
        state: "queued",
        progress: {
          percent: 0,
          currentVideo: undefined,
          currentVideoId: undefined,
          videoPercent: undefined,
          processed: [],
        },
      });
    },
    retry: (count, e) => e instanceof ApiError && e.retryable && count < 2,
  });
}
