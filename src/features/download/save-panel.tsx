"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Loader, Spinner } from "@/components/ui/loader";
import { ConnectDriveButton } from "@/features/auth/session-menu";
import { useSession } from "@/features/auth/use-session";
import { FolderPicker } from "@/features/folders/folder-picker";
import { ApiError } from "@/lib/api/errors";
import type { DownloadVideo } from "@/lib/api/schemas";
import { normalizeDrivePath } from "@/lib/drive-path";
import { useJobsStore } from "@/stores/jobs-store";
import { LiveJobCard } from "./job-actions";
import { useStartDownload } from "./use-start-download";

type Props = { videos: DownloadVideo[]; label: string; thumbs: string[] };

export function SavePanel({ videos, label, thumbs }: Props) {
  const { data: session, isPending } = useSession();
  const start = useStartDownload();
  const [path, setPath] = useState(
    () => useJobsStore.getState().lastPath ?? "/LabTrans",
  );
  const job = useJobsStore((s) => s.jobs.find((j) => j.key === start.data));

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

      <div
        className="flex min-h-6 items-center gap-2 text-sm text-danger"
        role={error ? "alert" : undefined}
      >
        {error && (
          <>
            <AlertCircle className="size-4 shrink-0" aria-hidden />{" "}
            {error.userMessage}
          </>
        )}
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
