import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  createJobsSlice,
  type JobsSlice,
} from "@/features/download/download.slice";
import {
  createFoldersSlice,
  type FoldersSlice,
} from "@/features/folders/folders.slice";

/** The app's persisted local state: job tracking + remembered Drive folders. */
export type AppStore = JobsSlice &
  FoldersSlice & {
    hydrated: boolean;
  };

export const useAppStore = create<AppStore>()(
  persist(
    (...a) => ({
      ...createJobsSlice(...a),
      ...createFoldersSlice(...a),
      hydrated: false,
    }),
    {
      name: "labtrans:v2",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true, // rehydrated in <Providers> after mount to avoid SSR mismatches
      partialize: (s) => ({
        jobs: s.jobs,
        folders: s.folders,
        lastPath: s.lastPath,
      }),
      onRehydrateStorage: () => () => useAppStore.setState({ hydrated: true }),
    },
  ),
);
