import { z } from "zod";
import { request } from "./client";

/** APIs backed by queues often send `null` for empty fields; treat it like "missing". */
const opt = <T extends z.ZodType>(schema: T) =>
  schema.nullish().transform((v) => v ?? undefined);

/**
 * Download history.
 *
 * Back-end returns a list of folders, each containing the videos saved into it.
 */
export const historyItemSchema = z.object({
  id: z.string(),
  userId: z.string(),
  jobId: z.string(),
  videoId: z.string(),
  videoTitle: z.string(),
  videoUrl: z.string(),
  mimeType: opt(z.string()),
  fileSize: opt(z.coerce.string()),
  thumbnail: opt(z.string()),
  duration: opt(z.coerce.number()),
  driveFolderId: z.string(),
  driveFolderPath: z.string(),
  driveFileId: z.string(),
  createdAt: z.string(), // ISO date
});

export const historyResponseSchema = z.array(historyItemSchema);

export type HistoryItem = z.infer<typeof historyItemSchema>;

export type HistoryVideo = {
  id: string;
  videoId: string;
  title: string;
  url: string;
  thumbnail?: string;
  duration?: number;
  driveFileId?: string;
  downloadedAt: string;
};

export type HistoryFolder = {
  folderId: string;
  folderPath: string;
  videos: HistoryVideo[];
  lastDownloadedAt: string;
};

/** Flip to false (or set NEXT_PUBLIC_MOCK_HISTORY=false) once the real endpoint is live. */
export const MOCK_HISTORY = process.env.NEXT_PUBLIC_MOCK_HISTORY === "true";

export async function getHistory(signal?: AbortSignal): Promise<HistoryItem[]> {
  return await request("/youtube/history", {
    schema: historyResponseSchema,
    signal,
  });
}
