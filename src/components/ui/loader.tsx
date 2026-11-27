"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** A clean circular spinner. */
export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn("relative size-4", className)} aria-hidden>
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-current border-t-transparent"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

/** Spinner plus shimmering status text. */
export function Loader({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={cn("flex items-center gap-3 text-muted", className)}
    >
      <Spinner />
      <span className="shimmer text-sm">{label}</span>
    </div>
  );
}
