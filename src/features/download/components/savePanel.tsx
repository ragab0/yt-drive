"use client";

import Link from "next/link";
import ConnectDriveButton from "@/features/auth/components/connectButton";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/errorState";
import { Loader, Spinner } from "@/components/ui/loader";
import { useSession } from "@/features/auth/hooks/useSession";
import { FolderPicker } from "@/features/folders/folderPicker";
import { ApiError } from "@/lib/api/errors";
import { normalizeDrivePath } from "@/features/folders/folders.helpers";
import { useAppStore } from "@/stores/appStore";
import { LiveJobCard } from "./jobActions";
import { useStartDownload } from "../hooks/useStartDownload";
import type { SavePanelProps } from "../download.types";

export function SavePanel({ videos, label, thumbs }: SavePanelProps) {
  const { data: session, isPending } = useSession();
  const start = useStartDownload();
  const [path, setPath] = useState(
    () => useAppStore.getState().lastPath ?? "/LabTrans",
  );
  const job = useAppStore((s) => s.jobs.find((j) => j.key === start.data));

  // Progress stays right here on the home page.
  if (start.isSuccess && job) {
    return (
      <div className="space-y-3">
        <LiveJobCard job={job} />
        <Link
          href="/downloads"
          className="inline-block text-sm text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
        >
          View all downloads
        </Link>
      </div>
    );
  }

  if (isPending)
    return <Loader label="Checking your Google account" className="py-6" />;

  if (!session?.authenticated) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line p-5">
        <div>
          <p className="font-medium">Connect Google Drive to save this</p>
          <p className="mt-0.5 text-sm text-muted">
            You&apos;ll pick a folder right after.
          </p>
        </div>
        <ConnectDriveButton />
      </div>
    );
  }

  const error = start.error instanceof ApiError ? start.error : null;
  const target = normalizeDrivePath(path);
  const count = videos.length;

  return (
    <section className="space-y-4" aria-labelledby="folder-heading">
      <h2 id="folder-heading" className="font-serif text-xl">
        Where should it go?
      </h2>

      <FolderPicker
        value={path}
        onChange={setPath}
        thumbs={thumbs}
        count={count}
      />

      <div className="min-h-6">
        {error && <ErrorState compact message={error.userMessage} />}
      </div>

      <Button
        size="lg"
        disabled={start.isPending || !target || count === 0}
        onClick={() => target && start.mutate({ videos, path: target, label })}
        className="w-full"
      >
        {start.isPending ? (
          <Spinner />
        ) : count === 0 ? (
          "Select a video"
        ) : (
          `Save ${count} ${count === 1 ? "video" : "videos"} to Drive`
        )}
      </Button>
    </section>
  );
}
