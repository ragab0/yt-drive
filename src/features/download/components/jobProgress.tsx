import { motion } from "motion/react";
import type { JobProgressProps } from "../download.types";

/** The bar shown while a job is queued or actively downloading. */
export function JobProgress({ job }: JobProgressProps) {
  const running = job.state === "queued" || job.state === "active";
  if (!running) return null;

  return (
    <div
      className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line relative"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={
        job.state === "active" ? Math.round(job.progress.percent) : undefined
      }
      aria-label="Download progress"
    >
      <motion.div
        className="h-full rounded-full bg-accent"
        initial={false}
        animate={{
          width: `${job.state === "active" ? Math.max(job.progress.percent, 3) : 25}%`,
          x: job.state === "queued" ? ["-100%", "400%"] : 0,
        }}
        transition={
          job.state === "queued"
            ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.5, ease: "easeOut" }
        }
      >
        {job.state === "active" && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        )}
      </motion.div>
    </div>
  );
}
