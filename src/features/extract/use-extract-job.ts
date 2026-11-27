"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ApiError } from "@/lib/api/errors";
import { isTerminal, normalizeJobState } from "@/lib/api/schemas";
import { getExtractStatus, startExtract } from "@/lib/api/youtube";

const POLL_MS = 1_500;
const GIVE_UP_MS = 3 * 60_000;

export type ExtractPhase = "idle" | "starting" | "queued" | "active" | "done" | "error";

const retryTransient = (max: number) => (count: number, e: Error) => {
  if (e instanceof ApiError) {
    // Retry 404s for a few times, as background jobs might take a moment to be visible in the status API.
    if (e.status === 404 && count < 5) return true;
    return e.retryable && count < max;
  }
  return false;
};

/** Starts an extraction job, then polls its status until it finishes or fails. */
export function useExtractJob() {
  const [job, setJob] = useState<{ id: string; statusUrl?: string } | null>(null);
  const jobId = job?.id ?? null;
  const [timedOut, setTimedOut] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  const start = useMutation({
    mutationFn: startExtract,
    retry: retryTransient(2),
    onSuccess: (created) => setJob({ id: created.jobId, statusUrl: created.statusUrl }),
  });

  const status = useQuery({
    queryKey: ["extract", jobId],
    queryFn: ({ signal }) => getExtractStatus(job!.id, job!.statusUrl, signal),
    enabled: jobId !== null && !timedOut,
    retry: retryTransient(5),
    refetchInterval: (q) => {
      if (q.state.status === "error") return false;
      const data = q.state.data;
      return data && isTerminal(normalizeJobState(data.state)) ? false : POLL_MS;
    },
  });

  const jobState = status.data ? normalizeJobState(status.data.state) : null;
  const running = jobId !== null && jobState !== "completed" && jobState !== "failed" && !status.isError;

  // Stop polling forever if the job never finishes.
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setTimedOut(true), GIVE_UP_MS);
    return () => clearTimeout(t);
  }, [running, jobId]);

  let error: ApiError | null = null;
  if (start.error) error = start.error instanceof ApiError ? start.error : null;
  else if (status.error) error = status.error instanceof ApiError ? status.error : null;
  else if (jobState === "failed")
    error = new ApiError("job", status.data?.failedReason || "We couldn't read that link. Check it and try again.");
  else if (timedOut) error = new ApiError("timeout", "Timed out waiting for the job");

  let phase: ExtractPhase = "idle";
  if (error) phase = "error";
  else if (start.isPending) phase = "starting";
  else if (jobState === "completed" && status.data?.result) phase = "done";
  else if (jobId) phase = jobState === "active" ? "active" : "queued";

  return {
    phase,
    error,
    result: phase === "done" ? status.data?.result ?? null : null,
    url,
    submit: (next: string) => {
      setUrl(next);
      setTimedOut(false);
      setJob(null);
      start.reset();
      start.mutate(next);
    },
    reset: () => {
      setTimedOut(false);
      setJob(null);
      start.reset();
    },
  };
}
