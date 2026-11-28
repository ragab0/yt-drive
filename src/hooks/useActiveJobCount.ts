import { isActiveJob, useJobsStore } from "@/stores/jobs-store";

export function useActiveJobCount() {
  return useJobsStore((s) => s.jobs.filter(isActiveJob).length);
}
