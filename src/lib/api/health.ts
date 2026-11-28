import { request } from "./client";
import { ApiError } from "./errors";

/** Resolves when the backend is awake (even if degraded); rejects when unreachable. */
export async function pingServer(): Promise<"up" | "degraded"> {
  try {
    await request("/health", { timeoutMs: 6_000 });
    return "up";
  } catch (e) {
    if (e instanceof ApiError && e.kind === "http" && e.status === 503)
      return "degraded";
    throw e;
  }
}
