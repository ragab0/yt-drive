import type { JobState } from "./job.types";

/** The API documents queued|active|completed|failed; queue libraries also emit waiting/delayed etc. */
export function normalizeJobState(state: string): JobState {
  const s = state.toLowerCase();
  return ["completed", "failed", "active"].includes(s)
    ? (s as JobState)
    : "queued";
}

export const isTerminal = (s: JobState) => s === "completed" || s === "failed";

/**
 * Create calls answer 202 with { message, jobId, statusUrl }. We poll the returned
 * statusUrl when it has the documented shape, and fall back to building it from jobId.
 */
export function statusPath(
  kind: "extract" | "download",
  jobId: string,
  statusUrl?: string,
) {
  const known = new RegExp(`^/api/youtube/${kind}/status/[^/]+$`);
  return statusUrl && known.test(statusUrl)
    ? statusUrl.slice(4)
    : `/youtube/${kind}/status/${encodeURIComponent(jobId)}`;
}
