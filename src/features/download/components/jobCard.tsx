import { Button, buttonStyles } from "@/components/ui/button";
import { PathCrumbs } from "@/features/folders/pathCrumbs";
import { CheckCircle2, CircleAlert, ExternalLink, RotateCw, X } from "lucide-react";
import { JobProgress } from "./jobProgress";
import { JobVideoRow } from "./jobVideoRow";
import type { JobCardProps } from "../download.types";

export function JobCard({ job, onRetry, onRemove, retrying }: JobCardProps) {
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

      <JobProgress job={job} />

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
        {job.videos.map((v) => (
          <JobVideoRow
            key={v.id}
            job={job}
            video={v}
            result={results.find((r) => r.id === v.id)}
          />
        ))}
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
