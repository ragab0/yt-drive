import { request } from "./client";
import { type DownloadVideo, downloadStatusSchema, extractStatusSchema, jobCreateSchema } from "./schemas";

/**
 * Create calls answer 202 with { message, jobId, statusUrl }. We poll the returned
 * statusUrl when it has the documented shape, and fall back to building it from jobId.
 */
function statusPath(kind: "extract" | "download", jobId: string, statusUrl?: string) {
  const known = new RegExp(`^/api/youtube/${kind}/status/[^/]+$`);
  return statusUrl && known.test(statusUrl) ? statusUrl.slice(4) : `/youtube/${kind}/status/${encodeURIComponent(jobId)}`;
}

export const startExtract = (url: string) =>
  request("/youtube/extract", { method: "POST", body: { url }, schema: jobCreateSchema, timeoutMs: 60_000 });

export const getExtractStatus = (jobId: string, statusUrl?: string, signal?: AbortSignal) =>
  request(statusPath("extract", jobId, statusUrl), { schema: extractStatusSchema, signal });

export const startDownload = (payload: { videos: DownloadVideo[]; path: string }) =>
  request("/youtube/download", { method: "POST", body: payload, schema: jobCreateSchema, timeoutMs: 60_000 });

export const getDownloadStatus = (jobId: string, statusUrl?: string, signal?: AbortSignal) =>
  request(statusPath("download", jobId, statusUrl), { schema: downloadStatusSchema, signal });
