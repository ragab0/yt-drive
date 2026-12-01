import type { StateCreator } from "zustand";
import type { JobState } from "@/lib/job/job.types";
import type { AppStore } from "@/stores/appStore";
import type {
  DownloadResult,
  DownloadVideo,
  JobProgress,
} from "./download.schemas";

export type TrackedJob = {
  key: string; // local id (server job ids can repeat after a backend reset)
  id: string; // server job id
  statusUrl?: string; // from the create response
  label: string;
  videos: DownloadVideo[];
  path: string;
  createdAt: number;
  state: JobState;
  progress: JobProgress;
  failedReason?: string;
  result?: DownloadResult;
};

export type JobsSlice = {
  jobs: TrackedJob[];
  addJob: (job: Omit<TrackedJob, "key">) => string;
  updateJob: (key: string, patch: Partial<TrackedJob>) => void;
  removeJob: (key: string) => void;
  clearFinished: () => void;
};

export const isActiveJob = (j: TrackedJob) =>
  j.state === "queued" || j.state === "active";

export const createJobsSlice: StateCreator<AppStore, [], [], JobsSlice> = (
  set,
) => ({
  jobs: [],
  addJob: (job) => {
    const key = `${job.createdAt}-${job.id}`;
    set((s) => ({ jobs: [{ ...job, key }, ...s.jobs].slice(0, 50) }));
    return key;
  },
  updateJob: (key, patch) =>
    set((s) => ({
      jobs: s.jobs.map((j) => (j.key === key ? { ...j, ...patch } : j)),
    })),
  removeJob: (key) =>
    set((s) => ({ jobs: s.jobs.filter((j) => j.key !== key) })),
  clearFinished: () => set((s) => ({ jobs: s.jobs.filter(isActiveJob) })),
});
