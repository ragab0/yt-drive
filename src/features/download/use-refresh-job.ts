"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

/** "Get progress": ask the server right now instead of waiting for the next poll. */
export function useRefreshJob(jobKey: string) {
  const qc = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  async function refresh() {
    setRefreshing(true);
    try {
      await qc.refetchQueries({ queryKey: ["download", jobKey] });
    } finally {
      setRefreshing(false);
    }
  }
  return { refresh, refreshing };
}
