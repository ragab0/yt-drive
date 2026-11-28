"use client";

import { useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";
import { JobsWatcher } from "@/features/download/jobs-watcher";
import { useJobsStore } from "@/stores/jobs-store";

export default function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            retry: false,
          },
        },
      }),
  );

  useEffect(() => {
    void useJobsStore.persist.rehydrate();
  }, []);

  return (
    <QueryClientProvider client={client}>
      <MotionConfig reducedMotion="user">
        {children}
        <JobsWatcher />
        <Toaster position="bottom-center" theme="system" />
      </MotionConfig>
    </QueryClientProvider>
  );
}
