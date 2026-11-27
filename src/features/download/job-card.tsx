"use client";

import { motion } from "motion/react";
import {
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  RotateCw,
  X,
} from "lucide-react";
import { Button, buttonStyles } from "@/components/ui/button";
import { Thumb } from "@/components/ui/thumb";
import { PathCrumbs } from "@/features/folders/path-crumbs";
import { formatDuration } from "@/lib/utils";
import type { TrackedJob } from "@/stores/jobs-store";

type Props = {
  job: TrackedJob;
  onRetry: () => void;
  onRemove: () => void;
  retrying?: boolean;
};

export function JobCard({ job, onRetry, onRemove, retrying }: Props) {
  const processedResults = job.progress.processed ?? [];
  const finalResults = job.result?.results ?? [];
  const results = finalResults.length > 0 ? finalResults : processedResults;

  const saved = results.filter((r) => r.status === "success").length;
  const skipped = results.filter((r) => r.status === "skipped").length;
  const failedItems = results.filter(
    (r) => r.status !== "success" && r.status !== "skipped",
  );
  const running = job.state === "queued" || job.state === "active";
  const failed = job.state === "failed";
  const warn = failed || (job.state === "completed" && failedItems.length > 0);

  let status = "Waiting in line";
  if (job.state === "active")
    status = `Saving ${job.videos.length} ${
      job.videos.length === 1 ? "video" : "videos"
    }, ${Math.round(job.progress.percent)}%`;
  if (job.state === "completed") {
    if (results.length === 0) status = "Saved";
    else if (failedItems.length > 0)
      status = `Saved ${saved} of ${results.length}`;
    else if (skipped > 0)
      status =
        saved > 0 ? `Saved ${saved}, skipped ${skipped}` : `Skipped ${skipped}`;
    else status = `Saved ${saved} of ${results.length}`;
  }
  if (failed) status = job.failedReason || "Something went wrong";

  return (
    <article className="rounded-2xl border border-line bg-surface p-6">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3
            className="truncate font-sans text-lg font-medium tracking-normal"
            title={job.label}
          >
            {job.label}
          </h3>
          <PathCrumbs path={job.path} className="mt-2.5" />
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
          className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line relative"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={
            job.state === "active"
              ? Math.round(job.progress.percent)
              : undefined
          }
          aria-label="Download progress"
        >
          <motion.div
            className="h-full rounded-full bg-accent"
            initial={false}
            animate={{
              width: `${job.state === "active" ? Math.max(job.progress.percent, 3) : 25}%`,
              x: job.state === "queued" ? ["-100%", "400%"] : 0,
            }}
            transition={
              job.state === "queued"
                ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.5, ease: "easeOut" }
            }
          >
            {job.state === "active" && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            )}
          </motion.div>
        </div>
      )}

      <p
        aria-live="polite"
        className={`mt-3 flex min-h-5 items-center gap-2 text-sm ${
          warn ? "text-danger" : "text-muted"
        }`}
      >
        {job.state === "completed" && !warn && (
          <CheckCircle2 className="size-4 text-ok" aria-hidden />
        )}
        {warn && <CircleAlert className="size-4 shrink-0" aria-hidden />}
        <span>{status}</span>
      </p>

      <ul className="mt-4 space-y-3">
        {job.videos.map((v, i) => {
          const result = results.find((r) => r.id === v.id);
          const isLastProcessedSuccess =
            processedResults.length > 0 &&
            processedResults[processedResults.length - 1].id === v.id &&
            processedResults[processedResults.length - 1].status === "success";

          const isUploading =
            job.state === "active" &&
            job.progress.currentVideoId === v.id &&
            isLastProcessedSuccess;

          const isActive =
            job.state === "active" &&
            !isUploading &&
            (job.progress.currentVideoId === v.id ||
              (job.progress.currentVideo === v.title && !result));

          const thumbnail = result?.thumbnail ?? v.thumbnail;
          const duration = result?.duration ?? v.duration;
          const title = result?.title ?? v.title;

          return (
            <li
              key={v.id ?? i}
              className={`flex flex-col gap-3 transition-opacity duration-300 ${!result && !isActive && !isUploading ? "opacity-50" : "opacity-100"}`}
            >
              <div className="flex items-center gap-4">
                <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-md bg-line">
                  {thumbnail && (
                    <Thumb src={thumbnail} className="size-full object-cover" />
                  )}
                  {duration && (
                    <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 text-[10px] font-medium text-white">
                      {formatDuration(duration)}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-medium" title={title}>
                    {title || "Untitled"}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-sm">
                    {isUploading ? (
                      <div className="flex items-center gap-2 text-accent">
                        <motion.div
                          animate={{ y: [0, -3, 0] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <ExternalLink className="size-3.5" />
                        </motion.div>
                        <span className="font-medium italic">
                          Finalizing upload...
                        </span>
                      </div>
                    ) : result ? (
                      <>
                        <p
                          className={
                            result.status === "success"
                              ? "text-ok"
                              : result.status === "skipped"
                                ? "text-muted"
                                : "text-danger"
                          }
                        >
                          {result.status === "success"
                            ? "Saved"
                            : result.status === "skipped"
                              ? "Skipped"
                              : "Failed"}
                        </p>
                        {result.status === "success" &&
                          (result.folderId || job.result?.folderId) && (
                            <>
                              <span className="text-line">•</span>
                              <a
                                href={`https://drive.google.com/drive/folders/${result.folderId || job.result?.folderId}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-muted underline-offset-4 hover:text-fg hover:underline"
                              >
                                View
                              </a>
                            </>
                          )}
                      </>
                    ) : isActive ? (
                      <div className="flex items-center gap-2 text-accent">
                        <RotateCw className="size-3.5 animate-spin" />
                        <span className="font-medium">Saving...</span>
                      </div>
                    ) : (
                      <p className="text-muted">Waiting</p>
                    )}
                  </div>
                </div>
              </div>
              {(isActive || isUploading) && (
                <div className="ml-[128px] mr-1 overflow-hidden rounded-full bg-line h-1">
                  <motion.div
                    className="h-full rounded-full bg-accent relative"
                    initial={false}
                    animate={{
                      width: isUploading
                        ? "100%"
                        : `${job.progress.videoPercent ?? 0}%`,
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {isUploading && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                        animate={{ opacity: ["-50%", "100%"] }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    )}
                  </motion.div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-wrap gap-2 empty:hidden">
        {job.state === "completed" && (
          <a
            href={
              job.result?.folderId
                ? `https://drive.google.com/drive/folders/${job.result.folderId}`
                : "https://drive.google.com/drive/my-drive"
            }
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ variant: "secondary", size: "sm" })}
          >
            Open Drive <ExternalLink className="size-3.5" aria-hidden />
          </a>
        )}
        {(failed || failedItems.length > 0) && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onRetry}
            disabled={retrying}
          >
            <RotateCw className="size-3.5" aria-hidden />{" "}
            {failedItems.length > 0 && !failed ? "Retry failed" : "Try again"}
          </Button>
        )}
      </div>
    </article>
  );
}
