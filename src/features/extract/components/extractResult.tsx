import { ExternalLink } from "lucide-react";
import { Thumb } from "@/components/ui/thumb";
import { formatDuration } from "@/lib/utils";
import type { ExtractResultProps } from "../extract.types";

export function ExtractResultView({
  result,
  videos,
  selected,
  onToggle,
  onToggleAll,
}: ExtractResultProps) {
  if (result.type === "video") {
    const v = videos[0];
    return (
      <article className="flex flex-col gap-4 rounded-2xl border border-line p-3 sm:flex-row sm:items-center">
        <Thumb
          src={v?.thumbnail ?? result.thumbnail}
          className="aspect-video w-full rounded-xl sm:w-72 sm:shrink-0"
        />
        <div className="space-y-1 px-1 pb-2 sm:pb-0">
          <h2 className="font-serif text-xl leading-snug">
            {v?.title ?? "Untitled video"}
          </h2>
          <p className="text-sm text-muted">
            Video{v?.duration ? `, ${formatDuration(v.duration)}` : ""}
          </p>
        </div>
      </article>
    );
  }

  const total = videos.reduce((sum, v) => sum + (v.duration ?? 0), 0);
  const allSelected = videos.length > 0 && selected.size === videos.length;

  return (
    <article className="overflow-hidden rounded-2xl border border-line">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
        <div className="min-w-0">
          <h2 className="font-serif text-2xl leading-snug">
            {result.title ?? "Playlist"}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {videos.length} {videos.length === 1 ? "video" : "videos"}
            {total > 0 && `, ${formatDuration(total)} in total`}
          </p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onToggleAll}
            className="size-4 accent-accent"
          />
          {selected.size} of {videos.length} selected
        </label>
      </header>
      <ul className="h-136 max-h-[70vh] divide-y divide-line overflow-y-auto">
        {videos.map((v) => (
          <li key={v.id}>
            <label className="flex cursor-pointer items-center gap-4 px-5 py-3 transition-colors hover:bg-line/40">
              <input
                type="checkbox"
                checked={selected.has(v.id)}
                onChange={() => onToggle(v.id)}
                className="size-4 shrink-0 accent-accent"
              />
              <Thumb
                src={v.thumbnail}
                className="aspect-video w-28 shrink-0 rounded-lg sm:w-44"
              />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-base leading-snug">{v.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {formatDuration(v.duration)}
                </p>
              </div>
              <a
                href={v.url}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open ${v.title} on YouTube`}
                className="text-muted transition-colors hover:text-fg"
              >
                <ExternalLink className="size-4" />
              </a>
            </label>
          </li>
        ))}
      </ul>
    </article>
  );
}
