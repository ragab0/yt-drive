import { request } from "@/lib/api/client";
import { statusPath } from "@/lib/job/job.helpers";
import { jobCreateSchema } from "@/lib/job/job.schemas";
import { type DownloadVideo, downloadStatusSchema } from "./download.schemas";

export function startDownload(payload: {
  videos: DownloadVideo[];
  path: string;
}) {
  return request("/youtube/download", {
    method: "POST",
    body: payload,
    schema: jobCreateSchema,
    timeoutMs: 60_000,
  });
}

export function getDownloadStatus(
  jobId: string,
  statusUrl?: string,
  signal?: AbortSignal,
) {
  return request(statusPath("download", jobId, statusUrl), {
    schema: downloadStatusSchema,
    signal,
  });
}
