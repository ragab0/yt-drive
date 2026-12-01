import { z } from "zod";
import { jobDataSchema } from "@/lib/job/job.schemas";
import { opt } from "@/lib/schemas";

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

export type DownloadResult = z.infer<typeof downloadResultSchema>;
export type JobProgress = z.infer<typeof jobProgressSchema>;
