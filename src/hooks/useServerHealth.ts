"use client";

import { useQuery } from "@tanstack/react-query";
import { pingServer } from "@/lib/api/health";

/** Polls quickly while the backend is unreachable (cold start), slowly once it's up. */
export function useServerHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: pingServer,
    retry: false,
    refetchInterval: (q) => (q.state.status === "success" ? 900_000 : 10_000),
  });
}
