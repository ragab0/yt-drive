import { z } from "zod";
import { opt } from "@/lib/schemas";

/** Download history. */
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
