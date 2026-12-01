"use client";

import {
  useQuery,
  type QueryFunction,
  type QueryKey,
} from "@tanstack/react-query";
import { retryJobStatus, toApiError } from "@/lib/api/errors";
import { isTerminal, normalizeJobState } from "@/lib/job/job.helpers";
import type { JobState } from "@/lib/job/job.types";

type Options = {
  /** How often to re-check while the job is still running. */
  pollMs?: number;
  /** How many times to retry transient failures. */
  retryMax?: number;
  enabled?: boolean;
};

/**
 * Polls a job status endpoint until it reaches a terminal state, then stops.
 */
export function useJobStatus<T extends { state: string }>(
  queryKey: QueryKey,
  queryFn: QueryFunction<T>,
  { pollMs = 2_000, retryMax = 5, enabled = true }: Options = {},
) {
  const query = useQuery({
    queryKey,
    queryFn,
    enabled,
    retry: retryJobStatus(retryMax),
    // Stop once the job has finished/failed, or as soon as the request itself errored.
    refetchInterval: (q) => {
      if (q.state.status === "error") return false;
      const data = q.state.data;
      return data && isTerminal(normalizeJobState(data.state)) ? false : pollMs;
    },
  });

  const state: JobState | null = query.data
    ? normalizeJobState(query.data.state)
    : null;
  const error = query.error ? toApiError(query.error) : null;

  return { query, state, error };
}
