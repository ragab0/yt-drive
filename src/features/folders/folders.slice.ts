import type { StateCreator } from "zustand";
import type { AppStore } from "@/stores/appStore";

export type FoldersSlice = {
  folders: string[]; // folder paths we have seen or created
  lastPath?: string;
  addFolder: (path: string) => void;
  removeFolder: (path: string) => void;
  rememberPath: (path: string) => void;
};

export const createFoldersSlice: StateCreator<
  AppStore,
  [],
  [],
  FoldersSlice
> = (set) => ({
  folders: ["/LabTrans"],
  // Only forgets the folder in this list; nothing is deleted from Drive.
  removeFolder: (path) =>
    set((s) => ({
      folders: s.folders.filter((p) => p !== path && !p.startsWith(path + "/")),
      lastPath:
        s.lastPath === path || s.lastPath?.startsWith(path + "/")
          ? undefined
          : s.lastPath,
    })),
  addFolder: (path) =>
    set((s) =>
      s.folders.includes(path)
        ? s
        : { folders: [...s.folders, path].slice(-60) },
    ),
  rememberPath: (path) =>
    set((s) => ({
      lastPath: path,
      folders: s.folders.includes(path)
        ? s.folders
        : [...s.folders, path].slice(-60),
    })),
});
