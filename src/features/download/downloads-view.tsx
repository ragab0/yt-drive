"use client";

import { useJobsStore } from "@/stores/jobs-store";
import { LiveJobCard } from "./job-actions";

/** Jobs that need attention: still running, failed, or finished with failures. */
export function ActivityList() {
  const jobs = useJobsStore((s) => s.jobs);
  const hydrated = useJobsStore((s) => s.hydrated);
  const clearFinished = useJobsStore((s) => s.clearFinished);

  const activity = jobs.filter(
    (j) =>
      j.state !== "completed" ||
      (j.result?.results ?? []).some((r) => r.status !== "success" && r.status !== "skipped"),
  );
  if (!hydrated || activity.length === 0) return null;

  return (
    <section aria-labelledby="activity" className="mb-14">
      <div className="mb-4 flex items-center justify-between">
        <h2 id="activity" className="text-2xl">
          In progress
        </h2>
        <button onClick={clearFinished} className="text-sm text-muted underline-offset-4 transition-colors hover:text-fg hover:underline">
          Clear finished
        </button>
      </div>
      <ul className="space-y-3">
        {activity.map((job) => (
          <li key={job.key}>
            <LiveJobCard job={job} />
          </li>
        ))}
      </ul>
    </section>
  );
}
