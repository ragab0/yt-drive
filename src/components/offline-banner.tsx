"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WifiOff } from "lucide-react";

function subscribe(cb: () => void) {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}

/** TanStack Query pauses requests while offline and resumes them when the connection returns. */
export function OfflineBanner() {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
  return (
    <AnimatePresence>
      {!online && (
        <motion.div role="status" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-b border-line bg-surface">
          <p className="container-x flex items-center gap-2 py-2.5 text-sm text-muted">
            <WifiOff className="size-4 shrink-0" aria-hidden /> You&apos;re offline. Saving jobs keep running on the server, and LabTrans catches up when you reconnect.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
