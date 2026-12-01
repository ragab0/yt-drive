/** Normalizes a Drive folder path to "/Folder/Sub", or null when it isn't valid. */
export function normalizeDrivePath(input: string): string | null {
  const parts = input
    .trim()
    .replace(/\\/g, "/")
    .split("/")
    .map((p) => p.trim())
    .filter(Boolean);
  if (
    parts.length === 0 ||
    parts.some((p) => p === "." || p === ".." || /[<>:"|?*]/.test(p))
  )
    return null;
  return "/" + parts.join("/");
}
