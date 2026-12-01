"use client";

import { useCallback, useMemo, useState } from "react";
import type { DownloadVideo } from "@/features/download/download.schemas";
import type { VideoSelection } from "../extract.types";

/** Checkbox selection over extracted videos; a fresh list starts fully selected. */
export function useExtractSelection(all: DownloadVideo[]): VideoSelection {
  const [deselected, setDeselected] = useState<Set<string>>(new Set());

  const selected = useMemo(
    () => new Set(all.filter((v) => !deselected.has(v.id)).map((v) => v.id)),
    [all, deselected],
  );
  const chosen = useMemo(
    () => all.filter((v) => selected.has(v.id)),
    [all, selected],
  );

  const toggle = useCallback((id: string) => {
    setDeselected((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }, []);

  // Nothing deselected means everything is selected, so this flips the whole list.
  const toggleAll = useCallback(
    () =>
      setDeselected((prev) =>
        prev.size === 0 ? new Set(all.map((v) => v.id)) : new Set(),
      ),
    [all],
  );

  const clear = useCallback(() => setDeselected(new Set()), []);

  return { selected, chosen, toggle, toggleAll, clear };
}
