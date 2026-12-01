"use client";

import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ApiError, retryTransient } from "@/lib/api/errors";
import { useJobStatus } from "@/hooks/useJobStatus";
import { getExtractStatus, startExtract } from "../extract.api";
import type { ExtractPhase } from "../extract.types";

const GIVE_UP_MS = 3 * 60_000;

/** Starts an extraction job, then polls its status until it finishes or fails. */
export function useExtractJob() {
  const [job, setJob] = useState<{ id: string; statusUrl?: string } | null>(
    null,
  );
  const jobId = job?.id ?? null;
  const [timedOut, setTimedOut] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  const start = useMutation({
    mutationFn: startExtract,
    retry: retryTransient(2),
    onSuccess: (created) =>
      setJob({ id: created.jobId, statusUrl: created.statusUrl }),
  });

  const {
    query: statusQuery,
    state: jobState,
    error: statusError,
  } = useJobStatus(
    ["extract", jobId],
    ({ signal }) => getExtractStatus(job!.id, job!.statusUrl, signal),
    { enabled: jobId !== null && !timedOut, pollMs: 1_500 },
  );

  const running =
    jobId !== null &&
    jobState !== "completed" &&
    jobState !== "failed" &&
    !statusError;

  // Stop polling forever if the job never finishes.
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setTimedOut(true), GIVE_UP_MS);
    return () => clearTimeout(t);
  }, [running, jobId]);

  let error: ApiError | null = null;
  if (start.error) error = start.error instanceof ApiError ? start.error : null;
  else if (statusError) error = statusError;
  else if (jobState === "failed")
    error = new ApiError(
      "job",
      statusQuery.data?.failedReason ||
        "We couldn't read that link. Check it and try again.",
    );
  else if (timedOut)
    error = new ApiError("timeout", "Timed out waiting for the job");

  let phase: ExtractPhase = "idle";
  if (error) phase = "error";
  else if (start.isPending) phase = "starting";
  else if (jobState === "completed" && statusQuery.data?.result) phase = "done";
  else if (jobId) phase = jobState === "active" ? "active" : "queued";

  return {
    phase,
    error,
    result: phase === "done" ? (statusQuery.data?.result ?? null) : null,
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
