"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, WifiOff } from "lucide-react";
import { RETRY_INTERVAL_MS, useServerHealth } from "@/hooks/useServerHealth";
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
export default function StatusBar() {
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
  const { isError, data, dataUpdatedAt } = useServerHealth();
  const degraded = online && data === "degraded";

  // Ticks once a second, but only while the countdown is on screen. Restarting
  // on dataUpdatedAt keeps it in step with each poll.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!degraded) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1_000);
    return () => clearInterval(id);
  }, [degraded, dataUpdatedAt]);

  const secondsLeft = Math.max(
    0,
    Math.ceil((dataUpdatedAt + RETRY_INTERVAL_MS - now) / 1_000),
  );

  const message = !online
    ? {
        kind: "offline",
        icon: <WifiOff className="size-4" aria-hidden />,
        text: "You're offline. Jobs keep running on the server, and LabTrans catches up when you reconnect.",
      }
    : degraded
      ? {
          kind: "degraded",
          icon: <AlertCircle className="size-4 text-danger" aria-hidden />,
          text: `The server is up but over-used. Downloads may fail until it recovers. ${
            secondsLeft > 0 ? `Retrying in ${secondsLeft}s.` : "Retrying…"
          }`,
        }
      : isError
        ? {
            kind: "waking",
            icon: <Spinner />,
            text: "The server is waking up. This can take up to a minute.",
          }
        : null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            // Re-keying on each poll remounts the pill, so the whole component
            // replays its animation and every retry is visible.
            key={message.kind === "degraded" ? dataUpdatedAt : message.kind}
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex max-w-md items-center gap-3 rounded-full border border-line bg-surface px-5 py-2.5 text-sm text-muted"
          >
            {message.icon}
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
