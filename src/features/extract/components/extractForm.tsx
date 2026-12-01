"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, ClipboardPaste } from "lucide-react";
import { HINTS } from "../extract.constants";
import type { ExtractFormProps } from "../extract.types";

/** The link input, its paste/submit buttons and the supported-link pills. */
export function ExtractForm({
  value,
  fieldError,
  shake,
  busy,
  onValueChange,
  onSubmit,
  onPaste,
}: ExtractFormProps) {
  return (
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
              onChange={(e) => onValueChange(e.target.value)}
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
            onClick={onPaste}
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
  );
}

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
