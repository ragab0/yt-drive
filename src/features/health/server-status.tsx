"use client";

import { AnimatePresence, motion } from "motion/react";
import { Loader2 } from "lucide-react";
import { useServerHealth } from "./use-server-health";

export function ServerStatus() {
  const { isError } = useServerHealth();

  return (
    <AnimatePresence>
      {isError && (
        <motion.div
          role="status"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden border-b border-line bg-surface"
        >
          <p className="container-x flex items-center gap-2 py-2.5 text-sm text-muted">
            <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden />
            The server is waking up. Free hosting sleeps when idle, so this can take up to a minute.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
