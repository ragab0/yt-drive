import type { TrackedJob } from "./download.slice";
import type { DownloadVideo, JobProgress } from "./download.schemas";

/** One entry from a job's `progress.processed` or `result.results` payloads. */
export type JobResultItem = JobProgress["processed"][number];

export type SavePanelProps = {
  videos: DownloadVideo[];
  label: string;
  thumbs: string[];
};

export type LiveJobCardProps = { job: TrackedJob };

export type JobCardProps = {
  job: TrackedJob;
  onRetry: () => void;
  onRemove: () => void;
  retrying?: boolean;
};

export type JobProgressProps = { job: TrackedJob };

export type JobVideoRowProps = {
  job: TrackedJob;
  video: DownloadVideo;
  result?: JobResultItem;
};
