import { z } from "zod";
import { jobDataSchema } from "@/lib/job/job.schemas";
import { opt } from "@/lib/schemas";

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

export type ExtractResult = z.infer<typeof extractResultSchema>;
