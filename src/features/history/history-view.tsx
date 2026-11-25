"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Search } from "lucide-react";
import { BrokenFrame, EmptyFolder } from "@/components/illustrations";
import { Button } from "@/components/ui/button";
import { Thumb } from "@/components/ui/thumb";
import { PathCrumbs } from "@/features/folders/path-crumbs";
import { getHistory, MOCK_HISTORY, type HistoryItem } from "@/lib/api/history";
import { toApiError } from "@/lib/api/errors";
import { useJobsStore } from "@/stores/jobs-store";

/** While history is mocked, videos you finish saving here are merged in so the page feels real. Delete with the mock. */
function localItems(jobs: ReturnType<typeof useJobsStore.getState>["jobs"]): HistoryItem[] {
  return jobs.flatMap((job) =>
    (job.result?.results ?? [])
      .filter((r) => r.status === "success")
      .map((r) => {
        const v = job.videos.find((x) => x.id === r.id);
        return {
          id: `${job.path}:${r.id}`,
          videoId: r.id ?? "",
          title: r.title ?? v?.title ?? "Untitled",
          url: v?.url ?? `https://www.youtube.com/watch?v=${r.id}`,
          thumbnail: r.id ? `https://i.ytimg.com/vi/${r.id}/mqdefault.jpg` : undefined,
          folder: job.path,
          savedAt: new Date(job.createdAt).toISOString(),
        };
      }),
  );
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
  const query = useQuery({ queryKey: ["history"], queryFn: ({ signal }) => getHistory(signal), retry: 1 });
  const jobs = useJobsStore((s) => s.jobs);
  const [filter, setFilter] = useState("");

  const groups = useMemo(() => {
    const merged = [...(MOCK_HISTORY ? localItems(jobs) : []), ...(query.data ?? [])];
    const unique = [...new Map(merged.map((i) => [i.id, i])).values()];
    const q = filter.trim().toLowerCase();
    const shown = q ? unique.filter((i) => i.title.toLowerCase().includes(q) || i.folder.toLowerCase().includes(q)) : unique;
    const byFolder = new Map<string, HistoryItem[]>();
    for (const item of shown.sort((a, b) => b.savedAt.localeCompare(a.savedAt))) byFolder.set(item.folder, [...(byFolder.get(item.folder) ?? []), item]);
    return [...byFolder.entries()];
  }, [query.data, jobs, filter]);

  if (query.isPending) return <Skeleton />;

  if (query.isError) {
    return (
      <div role="alert" className="flex flex-col items-center gap-2 py-10 text-center">
        <BrokenFrame className="w-40 text-fg" />
        <p className="font-serif text-xl">Couldn&apos;t load your history</p>
        <p className="max-w-md text-sm text-muted">{toApiError(query.error).userMessage}</p>
        <Button variant="secondary" size="sm" onClick={() => query.refetch()} className="mt-2">
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-4 transition-colors focus-within:border-fg/60 hover:border-muted/60">
        <Search className="size-4 text-muted" aria-hidden />
        <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search by title or folder" aria-label="Search history" className="h-11 w-full bg-transparent outline-none placeholder:text-muted" />
      </div>

      {groups.length === 0 ? (
        <div className="flex flex-col items-center py-10 text-center">
          <EmptyFolder className="w-44 text-fg" />
          <p className="mt-3 font-serif text-xl">{filter ? "No matches" : "Nothing saved yet"}</p>
          <p className="mt-1 text-sm text-muted">{filter ? "Try a different word." : "Videos you save will be listed here, grouped by folder."}</p>
        </div>
      ) : (
        groups.map(([folder, items]) => (
          <section key={folder} aria-label={folder}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <PathCrumbs path={folder} />
              <span className="text-xs text-muted">
                {items.length} {items.length === 1 ? "video" : "videos"}
              </span>
            </div>
            <ul className="divide-y divide-line rounded-2xl border border-line">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 p-3 transition-colors hover:bg-line/40">
                  <Thumb src={item.thumbnail} className="aspect-video w-24 shrink-0 rounded-lg sm:w-32" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm leading-snug sm:text-base">{item.title}</p>
                    <p className="mt-1 text-xs text-muted">Saved {new Date(item.savedAt).toLocaleDateString([], { dateStyle: "medium" })}</p>
                  </div>
                  <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Open ${item.title} on YouTube`} className="mr-1 text-muted transition-colors hover:text-fg">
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
