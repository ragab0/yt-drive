"use client";

import { motion } from "motion/react";
import { FolderOpen } from "lucide-react";
import { Thumb } from "@/components/ui/thumb";

/** A folder that catches video cards, re-played whenever the destination changes. */
export function FolderStack({ name, thumbs, count }: { name: string; thumbs: string[]; count: number }) {
  const cards = Array.from({ length: Math.min(3, Math.max(1, count)) }, (_, i) => thumbs[i]);
  return (
    <div className="relative mx-auto h-44 w-60 shrink-0" aria-hidden>
      {cards.map((src, i) => (
        <motion.div
          key={i}
          initial={{ y: -24, opacity: 0, rotate: 0 }}
          animate={{ y: 0, opacity: 1, rotate: (i - (cards.length - 1) / 2) * 7 }}
          transition={{ delay: 0.08 + i * 0.08, duration: 0.4, ease: "easeOut" }}
          style={{ zIndex: i }}
          className="absolute left-1/2 top-1 h-24 w-36 -translate-x-1/2 overflow-hidden rounded-lg border border-line bg-line"
        >
          <Thumb src={src} className="h-full w-full" />
        </motion.div>
      ))}
      <div className="absolute inset-x-0 bottom-0 z-10 h-28 rounded-2xl border border-line bg-surface">
        <div className="absolute -top-3 left-5 h-3.5 w-16 rounded-t-lg border border-b-0 border-line bg-surface" />
        <div className="flex h-full flex-col items-center justify-center gap-1 px-4 text-center">
          <FolderOpen className="size-5 text-muted" />
          <p className="max-w-full truncate text-sm font-medium">{name || "Choose a folder"}</p>
          <p className="text-xs text-muted">
            {count} {count === 1 ? "video" : "videos"} will land here
          </p>
        </div>
      </div>
    </div>
  );
}
