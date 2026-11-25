import { z } from "zod";
import { request } from "./client";

/**
 * Download history.
 *
 * PROPOSED backend contract (replace the mock when it exists):
 *   GET /api/youtube/history  ->  { items: HistoryItem[] }
 * Each item is one video together with the Drive folder it was saved into.
 */
export const historyItemSchema = z.object({
  id: z.string(),
  videoId: z.string(),
  title: z.string(),
  url: z.string(),
  thumbnail: z.string().nullish().transform((v) => v ?? undefined),
  folder: z.string(), // e.g. "/Courses/Elzero1"
  savedAt: z.string(), // ISO date
});
export const historyResponseSchema = z.object({ items: z.array(historyItemSchema) });
export type HistoryItem = z.infer<typeof historyItemSchema>;

/** Flip to false (or set NEXT_PUBLIC_MOCK_HISTORY=false) once the real endpoint is live. */
export const MOCK_HISTORY = process.env.NEXT_PUBLIC_MOCK_HISTORY !== "false";

export async function getHistory(signal?: AbortSignal): Promise<HistoryItem[]> {
  if (MOCK_HISTORY) return mockHistory(signal);
  return (await request("/youtube/history", { schema: historyResponseSchema, signal })).items;
}

// ---- mock -----------------------------------------------------------------

const day = 86_400_000;
const SEED = [
  ["ug0L5S2Qzwg", "Rajieen | راجعين (OFFICIAL MUSIC VIDEO)", "/Music", 1],
  ["VlLY0RAx-LQ", "Learn HTML: Lesson 01, Introduction", "/Courses/Elzero1", 2],
  ["dQw4w9WgXcQ", "Learn HTML: Lesson 02, Page structure", "/Courses/Elzero1", 2],
  ["aqz-KE-bpKQ", "Learn HTML: Lesson 03, Headings and text", "/Courses/Elzero1", 3],
  ["9bZkp7q19f0", "Learn CSS: Lesson 01, Selectors", "/Courses/Elzero3", 5],
  ["kJQP7kiw5Fk", "Learn CSS: Lesson 02, The box model", "/Courses/Elzero3", 5],
  ["60ItHLz5WEA", "Operating Systems: Processes and threads", "/LabTrans", 8],
  ["fJ9rUzIMcZQ", "Operating Systems: Scheduling", "/LabTrans", 9],
] as const;

async function mockHistory(signal?: AbortSignal): Promise<HistoryItem[]> {
  await new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, 900);
    signal?.addEventListener("abort", () => {
      clearTimeout(t);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
  const now = Date.now();
  return SEED.map(([videoId, title, folder, daysAgo]) => ({
    id: `${folder}:${videoId}`,
    videoId,
    title,
    folder,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    thumbnail: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
    savedAt: new Date(now - daysAgo * day).toISOString(),
  }));
}
