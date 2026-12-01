import { motion } from "motion/react";
import { Thumb } from "@/components/ui/thumb";
import { formatDuration } from "@/lib/utils";
import { ExternalLink, RotateCw } from "lucide-react";
import type { JobVideoRowProps } from "../download.types";

/** One video inside a job card: thumbnail, per-video progress and its result. */
export function JobVideoRow({ job, video, result }: JobVideoRowProps) {
  const processedResults = job.progress.processed ?? [];
  const lastProcessed = processedResults.at(-1);
  const isLastProcessedSuccess =
    lastProcessed?.id === video.id && lastProcessed?.status === "success";

  const isUploading =
    job.state === "active" &&
    job.progress.currentVideoId === video.id &&
    isLastProcessedSuccess;

  const isActive =
    job.state === "active" &&
    !isUploading &&
    (job.progress.currentVideoId === video.id ||
      (job.progress.currentVideo === video.title && !result));

  const thumbnail = result?.thumbnail ?? video.thumbnail;
  const duration = result?.duration ?? video.duration;
  const title = result?.title ?? video.title;

  return (
    <li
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
                <span className="font-medium italic">Finalizing upload...</span>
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
              width: isUploading ? "100%" : `${job.progress.videoPercent ?? 0}%`,
            }}
            transition={{ duration: 0.5 }}
          >
            {isUploading && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                animate={{ opacity: ["-50%", "100%"] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              />
            )}
          </motion.div>
        </div>
      )}
    </li>
  );
}
