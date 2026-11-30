import { useAppStore } from "@/stores/appStore";
import { isActiveJob } from "@/features/download/download.slice";

export function useActiveJobCount() {
  return useAppStore((s) => s.jobs.filter(isActiveJob).length);
}
