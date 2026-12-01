import { request } from "@/lib/api/client";
import { statusPath } from "@/lib/job/job.helpers";
import { jobCreateSchema } from "@/lib/job/job.schemas";
import { extractStatusSchema } from "./extract.schemas";

export function startExtract(url: string) {
  return request("/youtube/extract", {
    method: "POST",
    body: { url },
    schema: jobCreateSchema,
    timeoutMs: 60_000,
  });
}

export function getExtractStatus(
  jobId: string,
  statusUrl?: string,
  signal?: AbortSignal,
) {
  return request(statusPath("extract", jobId, statusUrl), {
    schema: extractStatusSchema,
    signal,
  });
}
