import { z } from "zod";

/** APIs backed by queues often send `null` for empty fields; treat it like "missing". */
const opt = <T extends z.ZodType>(schema: T) =>
  schema.nullish().transform((v) => v ?? undefined);

export const jobCreateSchema = z.object({
  message: opt(z.string()),
  jobId: z.coerce.string(),
  statusUrl: opt(z.string()),
});

export const videoSchema = z.object({
  id: z.coerce.string(),
  title: z
    .string()
    .nullish()
    .transform((v) => v ?? "Untitled"),
  thumbnail: opt(z.string()),
  duration: opt(z.coerce.number()),
  url: opt(z.string()),
});

export const extractResultSchema = z.object({
  // Documented as video | playlist; anything else (short, live…) is a single video.
  type: z
    .string()
    .transform((t) =>
      t.toLowerCase() === "playlist"
        ? ("playlist" as const)
        : ("video" as const),
    ),
  id: opt(z.coerce.string()),
  url: opt(z.string()),
  title: opt(z.string()),
  videoId: opt(z.coerce.string()),
  thumbnail: opt(z.string()),
  duration: opt(z.coerce.number()),
  videos: z
    .array(videoSchema)
    .nullish()
    .transform((v) => v ?? undefined),
});

// Both status endpoints return the queue's job object: { id, state, data, progress?, failedReason?, result? }.
// `data` is the original input payload of the job.
const jobDataSchema = z.record(z.string(), z.unknown()).nullish();

export const extractStatusSchema = z
  .object({
    id: z.coerce.string().optional(),
    jobId: z.coerce.string().optional(),
    state: z.string(),
    data: jobDataSchema,
    failedReason: opt(z.string()),
    result: extractResultSchema.nullish().transform((v) => v ?? undefined),
  })
  .transform((val) => ({
    ...val,
    id: val.id ?? val.jobId ?? "",
  }));

export const downloadResultSchema = z.object({
  folderId: opt(z.string()),
  results: z
    .array(
      z.object({
        id: opt(z.coerce.string()),
        status: z.string(),
        title: opt(z.string()),
        thumbnail: opt(z.string()),
        duration: opt(z.coerce.number()),
        folderId: opt(z.string()),
        driveFileId: opt(z.string()),
      }),
    )
    .nullish()
    .transform((v) => v ?? []),
});

export const jobProgressSchema = z.object({
  percent: z.number().default(0),
  currentVideo: opt(z.string()),
  currentVideoId: opt(z.coerce.string()),
  videoPercent: opt(z.number()),
  processed: z
    .array(
      z.object({
        id: opt(z.coerce.string()),
        status: z.string(),
        title: opt(z.string()),
        thumbnail: opt(z.string()),
        duration: opt(z.coerce.number()),
        folderId: opt(z.string()),
        driveFileId: opt(z.string()),
      }),
    )
    .nullish()
    .transform((v) => v ?? []),
});

export const downloadStatusSchema = z
  .object({
    id: z.coerce.string().optional(),
    jobId: z.coerce.string().optional(),
    state: z.string(),
    data: jobDataSchema,
    progress: z
      .union([z.number(), jobProgressSchema])
      .optional()
      .transform((v) => {
        if (typeof v === "number")
          return {
            percent: v,
            currentVideo: undefined,
            currentVideoId: undefined,
            videoPercent: undefined,
            processed: [],
          };
        return (
          v ?? {
            percent: 0,
            currentVideo: undefined,
            currentVideoId: undefined,
            videoPercent: undefined,
            processed: [],
          }
        );
      }),
    failedReason: opt(z.string()),
    result: downloadResultSchema.nullish().transform((v) => v ?? undefined),
  })
  .transform((val) => ({
    ...val,
    id: val.id ?? val.jobId ?? "",
  }));

/** Request body item for POST /youtube/download: { videos: DownloadVideo[], path } */
export type DownloadVideo = {
  id: string;
  title: string;
  url: string;
  thumbnail?: string;
  duration?: number;
  index?: number;
};

export type JobCreate = z.infer<typeof jobCreateSchema>;
export type Video = z.infer<typeof videoSchema>;
export type ExtractResult = z.infer<typeof extractResultSchema>;
export type ExtractStatus = z.infer<typeof extractStatusSchema>;
export type DownloadResult = z.infer<typeof downloadResultSchema>;
export type JobProgress = z.infer<typeof jobProgressSchema>;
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
