"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Search } from "lucide-react";
import { BrokenFrame, EmptyFolder } from "@/components/illustrations";
import { Button, buttonStyles } from "@/components/ui/button";
import { Thumb } from "@/components/ui/thumb";
import { PathCrumbs } from "@/features/folders/path-crumbs";
import {
  getHistory,
  MOCK_HISTORY,
  type HistoryFolder,
  type HistoryVideo,
} from "@/lib/api/history";
import { toApiError } from "@/lib/api/errors";
import { formatDuration } from "@/lib/utils";
import { useJobsStore } from "@/stores/jobs-store";

/** While history is mocked, videos you finish saving here are merged in so the page feels real. Delete with the mock. */
function localItems(
  jobs: ReturnType<typeof useJobsStore.getState>["jobs"],
): HistoryFolder[] {
  const byFolder = new Map<string, HistoryFolder>();

  for (const job of jobs) {
    const saved = (job.result?.results ?? [])
      .filter((r) => r.status === "success" || r.status === "skipped")
      .map((r) => {
        const v = job.videos.find((x) => x.id === r.id);
        return {
          id: `${job.path}:${r.id}`,
          videoId: r.id ?? "",
          title: r.title ?? v?.title ?? "Untitled",
          url: v?.url ?? `https://www.youtube.com/watch?v=${r.id}`,
          thumbnail:
            r.thumbnail ??
            v?.thumbnail ??
            (r.id ? `https://i.ytimg.com/vi/${r.id}/mqdefault.jpg` : undefined),
          duration: r.duration ?? v?.duration,
          driveFileId: r.driveFileId,
          downloadedAt: new Date(job.createdAt).toISOString(),
        } satisfies HistoryVideo;
      });

    if (saved.length === 0) continue;

    const existing = byFolder.get(job.path);
    if (existing) {
      existing.videos.push(...saved);
      const latest = saved[0].downloadedAt;
      if (latest > existing.lastDownloadedAt)
        existing.lastDownloadedAt = latest;
    } else {
      byFolder.set(job.path, {
        folderId: job.result?.folderId ?? job.path,
        folderPath: job.path,
        videos: saved,
        lastDownloadedAt: saved[0].downloadedAt,
      });
    }
  }

  return [...byFolder.values()];
}

function Skeleton() {
  return (
    <div className="space-y-8" aria-hidden>
      {[3, 2].map((rows, g) => (
        <div key={g} className="space-y-3">
          <div className="skeleton h-5 w-56 rounded-md" />
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="skeleton aspect-video w-28 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-4 w-3/4 rounded-md" />
                <div className="skeleton h-3 w-24 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function HistoryView() {
  const query = useQuery({
    queryKey: ["history"],
    queryFn: ({ signal }) => getHistory(signal),
    retry: 1,
  });
  const jobs = useJobsStore((s) => s.jobs);
  const [filter, setFilter] = useState("");

  const folders = useMemo(() => {
    // 1. Convert server history items into grouped folders
    const serverItems = query.data ?? [];
    const byPath = new Map<string, HistoryFolder>();

    for (const item of serverItems) {
      const video: HistoryVideo = {
        id: item.id,
        videoId: item.videoId,
        title: item.videoTitle,
        url: item.videoUrl,
        thumbnail: item.thumbnail,
        duration: item.duration,
        driveFileId: item.driveFileId,
        downloadedAt: item.createdAt,
      };

      const existing = byPath.get(item.driveFolderPath);
      if (existing) {
        existing.videos.push(video);
        if (video.downloadedAt > existing.lastDownloadedAt) {
          existing.lastDownloadedAt = video.downloadedAt;
        }
      } else {
        byPath.set(item.driveFolderPath, {
          folderId: item.driveFolderId,
          folderPath: item.driveFolderPath,
          videos: [video],
          lastDownloadedAt: video.downloadedAt,
        });
      }
    }

    // 2. Merge local (unsynced) jobs if mocking
    const localFolders = MOCK_HISTORY ? localItems(jobs) : [];

    for (const lf of localFolders) {
      const existing = byPath.get(lf.folderPath);
      if (existing) {
        const existingIds = new Set(existing.videos.map((v) => v.videoId));
        for (const v of lf.videos) {
          if (!existingIds.has(v.videoId)) {
            existing.videos.push(v);
            if (v.downloadedAt > existing.lastDownloadedAt) {
              existing.lastDownloadedAt = v.downloadedAt;
            }
          }
        }
      } else {
        byPath.set(lf.folderPath, lf);
      }
    }

    // 3. Filter and Sort
    const q = filter.trim().toLowerCase();
    const result = Array.from(byPath.values())
      .map((folder) => {
        const filteredVideos = q
          ? folder.videos.filter(
              (v) =>
                v.title.toLowerCase().includes(q) ||
                folder.folderPath.toLowerCase().includes(q),
            )
          : folder.videos;
        return { ...folder, videos: filteredVideos };
      })
      .filter((folder) => folder.videos.length > 0)
      .sort((a, b) => b.lastDownloadedAt.localeCompare(a.lastDownloadedAt));

    return result;
  }, [query.data, jobs, filter]);

  if (query.isPending) return <Skeleton />;

  if (query.isError) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center gap-2 py-10 text-center"
      >
        <BrokenFrame className="w-40 text-fg" />
        <p className="font-serif text-xl">Couldn&apos;t load your history</p>
        <p className="max-w-md text-sm text-muted">
          {toApiError(query.error).userMessage}
        </p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => query.refetch()}
          className="mt-2"
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-4 transition-colors focus-within:border-fg/60 hover:border-muted/60">
        <Search className="size-4 text-muted" aria-hidden />
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search by title or folder"
          aria-label="Search history"
          className="h-11 w-full bg-transparent outline-none placeholder:text-muted"
        />
      </div>

      {folders.length === 0 ? (
        <div className="flex flex-col items-center py-10 text-center">
          <EmptyFolder className="w-44 text-fg" />
          <p className="mt-3 font-serif text-xl">
            {filter ? "No matches" : "Nothing saved yet"}
          </p>
          <p className="mt-1 text-sm text-muted">
            {filter
              ? "Try a different word."
              : "Videos you save will be listed here, grouped by folder."}
          </p>
        </div>
      ) : (
        folders.map((folder) => (
          <section
            key={folder.folderId}
            aria-label={folder.folderPath}
            className="group"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <PathCrumbs path={folder.folderPath} />
                <p className="mt-1 text-xs text-muted">
                  {folder.videos.length}{" "}
                  {folder.videos.length === 1 ? "video" : "videos"} saved here
                </p>
              </div>
              <a
                href={
                  folder.folderId.startsWith("/")
                    ? "https://drive.google.com/drive/my-drive"
                    : `https://drive.google.com/drive/folders/${folder.folderId}`
                }
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({ variant: "secondary", size: "sm" })}
              >
                Open Drive <ExternalLink className="size-3.5" aria-hidden />
              </a>
            </div>
            <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
              {folder.videos
                .sort((a, b) => b.downloadedAt.localeCompare(a.downloadedAt))
                .map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-4 p-4 transition-colors hover:bg-line/20"
                  >
                    <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg bg-line sm:w-40">
                      <Thumb
                        src={item.thumbnail}
                        className="size-full object-cover"
                      />
                      {item.duration && (
                        <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 text-[10px] font-medium text-white">
                          {formatDuration(item.duration)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="line-clamp-2 text-sm font-medium leading-snug sm:text-base">
                        {item.title}
                      </h4>
                      <div className="mt-2 flex items-center gap-3 text-xs text-muted">
                        <span>
                          {new Date(item.downloadedAt).toLocaleDateString([], {
                            dateStyle: "medium",
                          })}
                        </span>
                        {item.driveFileId && (
                          <>
                            <span className="text-line">•</span>
                            <a
                              href={`https://drive.google.com/open?id=${item.driveFileId}`}
                              target="_blank"
                              rel="noreferrer"
                              className="underline-offset-4 hover:text-fg hover:underline"
                            >
                              View file
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${item.title} on YouTube`}
                      className="grid size-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-line/40 hover:text-fg"
                    >
                      <ExternalLink className="size-4" />
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
