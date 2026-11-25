"use client";

import { motion } from "motion/react";
import { CheckCircle2, CircleAlert, ExternalLink, RotateCw, X } from "lucide-react";
import { Button, buttonStyles } from "@/components/ui/button";
import { Dots } from "@/components/ui/loader";
import { PathCrumbs } from "@/features/folders/path-crumbs";
import type { TrackedJob } from "@/stores/jobs-store";

type Props = {
  job: TrackedJob;
  onRetry: () => void;
  onRemove: () => void;
  onRefresh?: () => void;
  retrying?: boolean;
  refreshing?: boolean;
};

export function JobCard({ job, onRetry, onRemove, onRefresh, retrying, refreshing }: Props) {
  const results = job.result?.results ?? [];
  const saved = results.filter((r) => r.status === "success").length;
  const failedItems = results.filter((r) => r.status !== "success");
  const running = job.state === "queued" || job.state === "active";
  const failed = job.state === "failed";
  const warn = failed || (job.state === "completed" && failedItems.length > 0);

  let status = "Waiting in line";
  if (job.state === "active") status = `Saving ${job.videos.length} ${job.videos.length === 1 ? "video" : "videos"}, ${Math.round(job.progress)}%`;
  if (job.state === "completed") status = results.length ? `Saved ${saved} of ${results.length}` : "Saved";
  if (failed) status = job.failedReason || "Something went wrong";

  return (
    <article className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-sans text-base font-medium tracking-normal" title={job.label}>
            {job.label}
          </h3>
          <PathCrumbs path={job.path} className="mt-2" />
        </div>
        <button
          onClick={onRemove}
          aria-label={running ? "Stop tracking this job" : "Remove from list"}
          title={running ? "Stop tracking (the server keeps going)" : "Remove"}
          className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-line/60 hover:text-fg"
        >
          <X className="size-4" />
        </button>
      </div>

      {running && (
        <div
          className="mt-4 h-1.5 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={job.state === "active" ? Math.round(job.progress) : undefined}
          aria-label="Download progress"
        >
          {job.state === "active" ? (
            <motion.div className="h-full rounded-full bg-accent" initial={false} animate={{ width: `${Math.max(job.progress, 3)}%` }} transition={{ duration: 0.5, ease: "easeOut" }} />
          ) : (
            <motion.div className="h-full w-1/4 rounded-full bg-accent/70" animate={{ x: ["-100%", "400%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
          )}
        </div>
      )}

      <p aria-live="polite" className={`mt-3 flex min-h-5 items-center gap-2 text-sm ${warn ? "text-danger" : "text-muted"}`}>
        {job.state === "completed" && !warn && <CheckCircle2 className="size-4 text-ok" aria-hidden />}
        {warn && <CircleAlert className="size-4 shrink-0" aria-hidden />}
        <span>{status}</span>
      </p>

      {results.length > 1 && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer text-muted hover:text-fg">Details for each video</summary>
          <ul className="mt-2 space-y-1.5">
            {results.map((r, i) => (
              <li key={r.id ?? i} className="flex items-center justify-between gap-3">
                <span className="truncate">{r.title ?? r.id}</span>
                <span className={r.status === "success" ? "text-ok" : "text-danger"}>{r.status === "success" ? "Saved" : "Failed"}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="mt-4 flex flex-wrap gap-2 empty:hidden">
        {running && onRefresh && (
          <Button variant="secondary" size="sm" onClick={onRefresh} disabled={refreshing} className="min-w-32">
            {refreshing ? <Dots /> : "Get progress"}
          </Button>
        )}
        {job.state === "completed" && (
          <a href="https://drive.google.com/drive/my-drive" target="_blank" rel="noreferrer" className={buttonStyles({ variant: "secondary", size: "sm" })}>
            Open Drive <ExternalLink className="size-3.5" aria-hidden />
          </a>
        )}
        {(failed || failedItems.length > 0) && (
          <Button variant="secondary" size="sm" onClick={onRetry} disabled={retrying}>
            <RotateCw className="size-3.5" aria-hidden /> {failedItems.length > 0 && !failed ? "Retry failed" : "Try again"}
          </Button>
        )}
      </div>
    </article>
  );
}
