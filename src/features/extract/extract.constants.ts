import { ExtractPhase } from "./extract.types";

export const HINTS = [
  "https://www.youtube.com/watch?v=…",
  "Paste a whole playlist link",
  "https://youtu.be/…",
  "A Short or a live stream works too",
];

export const STATUS_TEXT: Partial<Record<ExtractPhase, string>> = {
  starting: "Sending your link",
  queued: "Waiting in line",
  active: "Reading the details from YouTube",
};
