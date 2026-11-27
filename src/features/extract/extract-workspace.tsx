"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ClipboardPaste,
  ListVideo,
  Smartphone,
  Video,
} from "lucide-react";
import { BrokenFrame } from "@/components/illustrations";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/loader";
import { ConnectDriveButton } from "@/features/auth/session-menu";
import { SavePanel } from "@/features/download/save-panel";
import { cn } from "@/lib/utils";
import { listVideos, toDownloadVideo } from "@/lib/videos";
import { normalizeYouTubeUrl } from "@/lib/youtube-url";
import { ExtractResultView } from "./extract-result";
import { useExtractJob, type ExtractPhase } from "./use-extract-job";

const HINTS = [
  "https://www.youtube.com/watch?v=…",
  "Paste a whole playlist link",
  "https://youtu.be/…",
  "A Short or a live stream works too",
];
const KINDS = [
  { icon: Video, label: "Videos" },
  { icon: ListVideo, label: "Playlists" },
  { icon: Smartphone, label: "Shorts" },
];
const STATUS_TEXT: Partial<Record<ExtractPhase, string>> = {
  starting: "Sending your link",
  queued: "Waiting in line",
  active: "Reading the details from YouTube",
};

function RotatingHint({ hidden }: { hidden: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % HINTS.length), 3200);
    return () => clearInterval(t);
  }, []);
  if (hidden) return null;
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 flex items-center overflow-hidden text-muted"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="truncate"
        >
          {HINTS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function ExtractWorkspace() {
  const job = useExtractJob();
  const [value, setValue] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const [deselected, setDeselected] = useState<Set<string>>(new Set());
  const busy =
    job.phase === "starting" ||
    job.phase === "queued" ||
    job.phase === "active";

  const all = useMemo(
    () => (job.result && job.url ? listVideos(job.result, job.url) : []),
    [job.result, job.url],
  );
  const selected = useMemo(
    () => new Set(all.filter((v) => !deselected.has(v.id)).map((v) => v.id)),
    [all, deselected],
  );
  const chosen = useMemo(
    () => all.filter((v) => selected.has(v.id)),
    [all, selected],
  );

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const url = normalizeYouTubeUrl(value);
    if (!url) {
      setFieldError("That isn't a YouTube video or playlist link.");
      setShake((n) => n + 1);
      return;
    }
    setFieldError(null);
    setDeselected(new Set());
    job.submit(url);
  }

  async function paste() {
    try {
      setValue((await navigator.clipboard.readText()).trim());
      setFieldError(null);
    } catch {
      setFieldError(
        "Your browser blocked clipboard access. Paste with Ctrl+V instead.",
      );
    }
  }

  const toggle = (id: string) =>
    setDeselected((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  const toggleAll = () =>
    setDeselected(
      selected.size === all.length ? new Set(all.map((v) => v.id)) : new Set(),
    );

  return (
    <div>
      <form onSubmit={onSubmit} noValidate>
        <motion.div
          key={shake}
          initial={false}
          animate={shake > 0 ? { x: [0, -6, 6, -3, 3, 0] } : {}}
          transition={{ duration: 0.3 }}
        >
          <div
            className={cn(
              "flex items-center gap-1 rounded-2xl border bg-surface p-1.5 pl-5 transition-colors duration-150",
              fieldError
                ? "border-danger"
                : "border-line hover:border-muted/20 focus-within:border-fg/30!",
            )}
          >
            <div className="relative min-w-0 flex-1">
              <input
                id="url"
                type="url"
                inputMode="url"
                spellCheck={false}
                aria-label="YouTube link"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  if (fieldError) setFieldError(null);
                }}
                disabled={busy}
                aria-invalid={Boolean(fieldError)}
                aria-describedby="url-note"
                className="relative z-10 h-12 w-full min-w-0 bg-transparent text-base outline-none"
              />
              <RotatingHint hidden={value.length > 0} />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={paste}
              disabled={busy}
              aria-label="Paste from clipboard"
              title="Paste from clipboard"
              className="size-10 px-0"
            >
              <ClipboardPaste className="size-4" />
            </Button>
            <Button
              type="submit"
              disabled={busy || !value.trim()}
              className="h-12"
            >
              Look up <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </motion.div>
      </form>
      <motion.ul
        className="mt-4 flex flex-wrap gap-2"
        aria-label="Supported links"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.05 } },
        }}
      >
        {KINDS.map(({ icon: Icon, label }, i) => (
          <li key={label}>
            <button
              type="button"
              className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-transparent p-1.5 text-sm font-medium text-muted transition-colors hover:bg-line/40 motion-reduce:animate-none"
            >
              <Icon className="size-4" aria-hidden />
              <span className="leading-5">{label}</span>
            </button>
          </li>
        ))}
      </motion.ul>

      <div aria-live="polite" className="mt-8 empty:hidden">
        <AnimatePresence mode="wait" initial={false}>
          {busy && (
            <motion.div
              key="progress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="py-4"
            >
              <Loader label={STATUS_TEXT[job.phase] ?? "Working"} />
            </motion.div>
          )}

          {job.phase === "error" && job.error && (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              role="alert"
              className="flex flex-col items-center gap-2 py-4 text-center"
            >
              <BrokenFrame className="w-40 text-fg" />
              <p className="font-serif text-xl">Couldn&apos;t look that up</p>
              <p className="max-w-md text-sm text-muted">
                {job.error.userMessage}
              </p>
              <details className="max-w-md text-xs text-muted">
                <summary className="cursor-pointer hover:text-fg">
                  Technical details
                </summary>
                <p className="mt-1 break-words text-left font-mono">
                  {job.error.detail}
                </p>
              </details>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {job.error.isUnauthorized && <ConnectDriveButton />}
                <Button variant="secondary" size="sm" onClick={job.reset}>
                  Try again
                </Button>
              </div>
            </motion.div>
          )}

          {job.phase === "done" && job.result && job.url && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <ExtractResultView
                result={job.result}
                videos={all}
                selected={selected}
                onToggle={toggle}
                onToggleAll={toggleAll}
              />
              <SavePanel
                key={job.url}
                videos={chosen.map(toDownloadVideo)}
                label={job.result.title ?? chosen[0]?.title ?? job.url}
                thumbs={chosen
                  .map((v) => v.thumbnail)
                  .filter((t): t is string => Boolean(t))}
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  job.reset();
                  setValue("");
                }}
              >
                Start over with another link
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
