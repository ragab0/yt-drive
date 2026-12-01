import { request } from "@/lib/api/client";
import {
  historyResponseSchema,
  type HistoryItem,
} from "./history.schemas";

/** Flip to false (or set NEXT_PUBLIC_MOCK_HISTORY=false) once the real endpoint is live. */
export const MOCK_HISTORY = process.env.NEXT_PUBLIC_MOCK_HISTORY === "true";

export async function getHistory(signal?: AbortSignal): Promise<HistoryItem[]> {
  return await request("/youtube/history", {
    schema: historyResponseSchema,
    signal,
  });
}
