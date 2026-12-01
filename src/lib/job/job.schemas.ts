import { z } from "zod";
import { opt } from "@/lib/schemas";

/**
 * Create calls answer 202 with { message, jobId, statusUrl }.
 */
export const jobCreateSchema = z.object({
  message: opt(z.string()),
  jobId: z.coerce.string(),
  statusUrl: opt(z.string()),
});

// Both status endpoints return the queue's job object: { id, state, data, progress?, failedReason?, result? }.
// `data` is the original input payload of the job.
export const jobDataSchema = z.record(z.string(), z.unknown()).nullish();
