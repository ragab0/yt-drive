import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/** The app's persisted local state: job tracking + remembered Drive folders. */
export type AppStore = {
  hydrated: boolean;
};

export const useAppStore = create<AppStore>()(
  persist(
    (...a) => ({
      hydrated: false,
    }),
    {
      name: "labtrans:v2",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true, // rehydrated in <Providers> after mount to avoid SSR mismatches
      partialize: (s) => ({}),
      onRehydrateStorage: () => () => useAppStore.setState({ hydrated: true }),
    },
  ),
);
