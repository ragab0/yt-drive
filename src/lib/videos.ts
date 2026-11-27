import type { DownloadVideo, ExtractResult } from "./api/schemas";
import { extractVideoId } from "./youtube-url";

export type PickableVideo = DownloadVideo & {
  thumbnail?: string;
  duration?: number;
};

const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** Flattens an extraction result (video or playlist) into a list of videos that can be saved. */
export function listVideos(
  result: ExtractResult,
  sourceUrl: string,
): PickableVideo[] {
  if (result.type === "playlist") {
    return (result.videos ?? []).map((v, i) => ({
      id: v.id,
      title: v.title,
      url: v.url ?? watchUrl(v.id),
      thumbnail: v.thumbnail,
      duration: v.duration,
      index: i + 1, // Playlists are 1-indexed in UI/UX usually
    }));
  }
  const first = result.videos?.[0];
  const id =
    result.videoId ?? first?.id ?? extractVideoId(result.url ?? sourceUrl);
  if (!id) return [];
  return [
    {
      id,
      title: result.title ?? first?.title ?? "Untitled video",
      url: result.url ?? first?.url ?? watchUrl(id),
      thumbnail: result.thumbnail ?? first?.thumbnail,
      duration: result.duration ?? first?.duration,
      index: 1,
    },
  ];
}

/** The exact shape POST /youtube/download expects for each video. */
export const toDownloadVideo = ({
  id,
  title,
  url,
  thumbnail,
  duration,
  index,
}: PickableVideo): DownloadVideo => ({
  id,
  title,
  url,
  thumbnail,
  duration,
  index,
});
