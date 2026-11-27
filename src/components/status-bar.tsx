"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WifiOff } from "lucide-react";
import { useServerHealth } from "@/features/health/use-server-health";
import { Spinner } from "./ui/loader";

function subscribe(cb: () => void) {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}

/** Floats above the page, so a banner appearing never shifts anything. */
export function StatusBar() {
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
  const { isError } = useServerHealth();

  const message = !online
    ? {
        icon: <WifiOff className="size-4" aria-hidden />,
        text: "You're offline. Jobs keep running on the server, and LabTrans catches up when you reconnect.",
      }
    : isError
      ? {
          icon: <Spinner />,
          text: "The server is waking up. This can take up to a minute.",
        }
      : null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <AnimatePresence mode="wait">
        {message && (
          <motion.p
            key={message.text}
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex max-w-md items-center gap-3 rounded-full border border-line bg-surface px-5 py-2.5 text-sm text-muted"
          >
            {message.icon}
            {message.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
