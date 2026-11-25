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

/** Pulls the video id out of a watch / youtu.be / shorts / live link. */
export function extractVideoId(input: string): string | undefined {
  try {
    const u = new URL(input);
    if (u.hostname.endsWith("youtu.be")) return u.pathname.slice(1) || undefined;
    return u.searchParams.get("v") ?? /^\/(?:shorts|live|embed)\/([\w-]+)/.exec(u.pathname)?.[1];
  } catch {
    return undefined;
  }
}
