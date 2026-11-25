"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Three softly pulsing dots. */
export function Dots({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-1.5 rounded-full bg-current"
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}

/** Dots plus shimmering status text. */
export function Loader({ label, className }: { label: string; className?: string }) {
  return (
    <div role="status" className={cn("flex items-center gap-3 text-muted", className)}>
      <Dots />
      <span className="shimmer text-sm">{label}</span>
    </div>
  );
}
