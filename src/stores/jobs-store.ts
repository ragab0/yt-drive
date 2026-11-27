import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { DownloadResult, DownloadVideo, JobState, JobProgress } from "@/lib/api/schemas";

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

type JobsState = {
  jobs: TrackedJob[];
  folders: string[]; // folder paths we have seen or created
  lastPath?: string;
  hydrated: boolean;
  addJob: (job: Omit<TrackedJob, "key">) => string;
  updateJob: (key: string, patch: Partial<TrackedJob>) => void;
  removeJob: (key: string) => void;
  clearFinished: () => void;
  addFolder: (path: string) => void;
  removeFolder: (path: string) => void;
  rememberPath: (path: string) => void;
};

export const isActiveJob = (j: TrackedJob) => j.state === "queued" || j.state === "active";

export const useJobsStore = create<JobsState>()(
  persist(
    (set) => ({
      jobs: [],
      folders: ["/LabTrans"],
      hydrated: false,
      addJob: (job) => {
        const key = `${job.createdAt}-${job.id}`;
        set((s) => ({ jobs: [{ ...job, key }, ...s.jobs].slice(0, 50) }));
        return key;
      },
      updateJob: (key, patch) => set((s) => ({ jobs: s.jobs.map((j) => (j.key === key ? { ...j, ...patch } : j)) })),
      removeJob: (key) => set((s) => ({ jobs: s.jobs.filter((j) => j.key !== key) })),
      clearFinished: () => set((s) => ({ jobs: s.jobs.filter(isActiveJob) })),
      // Only forgets the folder in this list; nothing is deleted from Drive.
      removeFolder: (path) =>
        set((s) => ({
          folders: s.folders.filter((p) => p !== path && !p.startsWith(path + "/")),
          lastPath: s.lastPath === path || s.lastPath?.startsWith(path + "/") ? undefined : s.lastPath,
        })),
      addFolder: (path) => set((s) => (s.folders.includes(path) ? s : { folders: [...s.folders, path].slice(-60) })),
      rememberPath: (path) =>
        set((s) => ({ lastPath: path, folders: s.folders.includes(path) ? s.folders : [...s.folders, path].slice(-60) })),
    }),
    {
      name: "labtrans:v2",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true, // rehydrated in <Providers> after mount to avoid SSR mismatches
      partialize: (s) => ({ jobs: s.jobs, folders: s.folders, lastPath: s.lastPath }),
      onRehydrateStorage: () => () => useJobsStore.setState({ hydrated: true }),
    },
  ),
);
