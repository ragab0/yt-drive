import { z } from "zod";

/** APIs backed by queues often send `null` for empty fields; treat it like "missing". */
const opt = <T extends z.ZodType>(schema: T) => schema.nullish().transform((v) => v ?? undefined);

export const jobCreateSchema = z.object({
  message: opt(z.string()),
  jobId: z.coerce.string(),
  statusUrl: opt(z.string()),
});

export const videoSchema = z.object({
  id: z.coerce.string(),
  title: z.string().nullish().transform((v) => v ?? "Untitled"),
  thumbnail: opt(z.string()),
  duration: opt(z.coerce.number()),
  url: opt(z.string()),
});

export const extractResultSchema = z.object({
  // Documented as video | playlist; anything else (short, live…) is a single video.
  type: z.string().transform((t) => (t.toLowerCase() === "playlist" ? ("playlist" as const) : ("video" as const))),
  id: opt(z.coerce.string()),
  url: opt(z.string()),
  title: opt(z.string()),
  videoId: opt(z.coerce.string()),
  thumbnail: opt(z.string()),
  duration: opt(z.coerce.number()),
  videos: z.array(videoSchema).nullish().transform((v) => v ?? undefined),
});

// Both status endpoints return the queue's job object: { id, state, data, progress?, failedReason?, result? }.
// `data` is the original input payload of the job.
const jobDataSchema = z.record(z.string(), z.unknown()).nullish();

export const extractStatusSchema = z.object({
  id: z.coerce.string(),
  state: z.string(),
  data: jobDataSchema,
  failedReason: opt(z.string()),
  result: extractResultSchema.nullish().transform((v) => v ?? undefined),
});

export const downloadResultSchema = z.object({
  folderId: opt(z.string()),
  results: z
    .array(z.object({ id: opt(z.coerce.string()), status: z.string(), title: opt(z.string()) }))
    .nullish()
    .transform((v) => v ?? []),
});

export const downloadStatusSchema = z.object({
  id: z.coerce.string(),
  state: z.string(),
  data: jobDataSchema,
  progress: z.unknown().optional().transform((v) => (typeof v === "number" ? v : undefined)),
  failedReason: opt(z.string()),
  result: downloadResultSchema.nullish().transform((v) => v ?? undefined),
});

/** Request body item for POST /youtube/download: { videos: DownloadVideo[], path } */
export type DownloadVideo = { id: string; title: string; url: string };

export type JobCreate = z.infer<typeof jobCreateSchema>;
export type Video = z.infer<typeof videoSchema>;
export type ExtractResult = z.infer<typeof extractResultSchema>;
export type ExtractStatus = z.infer<typeof extractStatusSchema>;
export type DownloadResult = z.infer<typeof downloadResultSchema>;
export type DownloadStatus = z.infer<typeof downloadStatusSchema>;

export type JobState = "queued" | "active" | "completed" | "failed";

/** The API documents queued|active|completed|failed; queue libraries also emit waiting/delayed etc. */
export function normalizeJobState(state: string): JobState {
  const s = state.toLowerCase();
  if (s === "completed") return "completed";
  if (s === "failed") return "failed";
  if (s === "active" || s === "processing") return "active";
  return "queued";
}

export const isTerminal = (s: JobState) => s === "completed" || s === "failed";
