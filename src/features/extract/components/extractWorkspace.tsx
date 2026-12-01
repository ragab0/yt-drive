"use client";

import ConnectDriveButton from "@/features/auth/components/connectButton";
import { useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/errorState";
import { Loader } from "@/components/ui/loader";
import { SavePanel } from "@/features/download/components/savePanel";
import { listVideos } from "../extract.helpers";
import { ExtractForm } from "./extractForm";
import { ExtractResultView } from "./extractResult";
import { useExtractForm } from "../hooks/useExtractForm";
import { useExtractJob } from "../hooks/useExtractJob";
import { useExtractSelection } from "../hooks/useExtractSelection";
import { STATUS_TEXT } from "../extract.constants";
import type { ExtractWorkspaceProps } from "../extract.types";

export function ExtractWorkspace({ supportedLinks }: ExtractWorkspaceProps) {
  const job = useExtractJob();
  const all = useMemo(
    () => (job.result && job.url ? listVideos(job.result, job.url) : []),
    [job.result, job.url],
  );
  const { selected, chosen, toggle, toggleAll, clear } =
    useExtractSelection(all);
  const form = useExtractForm((url) => {
    clear();
    job.submit(url);
  });

  const busy =
    job.phase === "starting" ||
    job.phase === "queued" ||
    job.phase === "active";

  return (
    <div>
      <ExtractForm
        value={form.value}
        fieldError={form.fieldError}
        shake={form.shake}
        busy={busy}
        onValueChange={form.change}
        onSubmit={form.submit}
        onPaste={form.paste}
      />

      {supportedLinks}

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
            >
              <ErrorState
                className="py-4"
                title="Couldn't look that up"
                message={job.error.userMessage}
                detail={job.error.detail}
                action={
                  job.error.isUnauthorized ? <ConnectDriveButton /> : undefined
                }
                onRetry={job.reset}
              />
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
                videos={chosen}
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
                  form.reset();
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
