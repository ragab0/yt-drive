"use client";

import { useQuery } from "@tanstack/react-query";
import { pingServer } from "@/lib/api/health";

/** How often we re-check the backend while it's unreachable or degraded. */
export const RETRY_INTERVAL_MS = 10_000;

/**
 * Polls quickly while the backend is unreachable (cold start) or degraded, and
 * backs off once it reports healthy.
 */
export function useServerHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: pingServer,
    retry: false,
    // "degraded" (503) is a resolved value, not an error, so it must not back off.
    refetchInterval: (q) =>
      q.state.data === "up" ? 900_000 : RETRY_INTERVAL_MS,
  });
}
