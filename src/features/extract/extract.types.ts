import type { FormEvent, ReactNode } from "react";
import type { ExtractResult } from "./extract.schemas";
import type { DownloadVideo } from "@/features/download/download.schemas";

/** Extract job lifecycle. */
export type ExtractPhase =
  | "idle"
  | "starting"
  | "queued"
  | "active"
  | "done"
  | "error";

/**
 * Props for the extract island. `supportedLinks` is rendered by the server page
 * and slotted in, so that static markup never enters the client bundle.
 */
export type ExtractWorkspaceProps = {
  supportedLinks: ReactNode;
};

/** Props for the link form. All state is owned by `useExtractForm`. */
export type ExtractFormProps = {
  value: string;
  fieldError: string | null;
  shake: number;
  busy: boolean;
  onValueChange: (value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onPaste: () => void;
};

/** Props for the extraction result (video card or selectable playlist). */
export type ExtractResultProps = {
  result: ExtractResult;
  videos: DownloadVideo[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  onToggleAll: () => void;
};

/** The checkbox selection over a list of extracted videos. */
export type VideoSelection = {
  selected: Set<string>;
  chosen: DownloadVideo[];
  toggle: (id: string) => void;
  toggleAll: () => void;
  clear: () => void;
};
