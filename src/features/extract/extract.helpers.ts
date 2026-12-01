import type { DownloadVideo } from "../download/download.schemas";
import type { ExtractResult } from "./extract.schemas";

const HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
  "www.youtu.be",
]);

/** Returns a clean YouTube video/playlist URL, or null when the input isn't one. */
export function normalizeYouTubeUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;

  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }

  const host = url.hostname.toLowerCase();
  if (!HOSTS.has(host)) return null;

  const isShortLink = host.endsWith("youtu.be");
  const valid = isShortLink
    ? url.pathname.length > 1
    : url.searchParams.has("v") ||
      url.searchParams.has("list") ||
      /^\/(shorts|live|embed)\/[\w-]+/.test(url.pathname);

  return valid ? url.toString() : null;
}

/** Pulls the video id out */
export function extractVideoId(input: string): string | undefined {
  try {
    const u = new URL(input);
    if (u.hostname.endsWith("youtu.be"))
      return u.pathname.slice(1) || undefined;
    return (
      u.searchParams.get("v") ??
      /^\/(?:shorts|live|embed)\/([\w-]+)/.exec(u.pathname)?.[1]
    );
  } catch {
    return undefined;
  }
}

const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** Flattens an extraction result (video or playlist) into a list of videos that can be saved. */
export function listVideos(
  result: ExtractResult,
  sourceUrl: string,
): DownloadVideo[] {
  if (result.type === "playlist") {
    return (result.videos ?? []).map((v, i) => ({
      id: v.id,
      title: v.title,
      url: v.url ?? watchUrl(v.id),
      thumbnail: v.thumbnail,
      duration: v.duration,
      index: i + 1,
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
