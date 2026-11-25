"use client";

import { motion } from "motion/react";
import { CheckCircle2, ChevronRight, Folder, FolderOpen } from "lucide-react";

const frame = "flex h-48 w-full flex-col justify-center rounded-2xl border border-line bg-surface p-5";

export function PasteMock() {
  return (
    <div className={frame} aria-hidden>
      <div className="flex items-center gap-2 rounded-xl border border-fg/60 bg-bg/60 p-3">
        <motion.span
          className="block h-2.5 rounded-full bg-fg/70"
          initial={{ width: 0 }}
          whileInView={{ width: "70%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
        <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} className="h-4 w-0.5 bg-fg" />
        <span className="ml-auto rounded-full bg-accent px-3 py-1 text-xs text-accent-fg">Look up</span>
      </div>
    </div>
  );
}

export function ReadMock() {
  return (
    <div className={frame} aria-hidden>
      <div className="flex items-center gap-4">
        <div className="aspect-video w-28 shrink-0 skeleton rounded-lg" />
        <div className="flex-1 space-y-2.5">
          <div className="h-3 w-4/5 rounded-full bg-fg/70" />
          <div className="h-2.5 w-1/2 rounded-full bg-line" />
          <span className="inline-block rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">Playlist · 12 videos</span>
        </div>
      </div>
    </div>
  );
}

export function FolderMock() {
  return (
    <div className={`${frame} gap-1 text-sm`} aria-hidden>
      <div className="flex items-center gap-2 px-2 py-1.5"><Folder className="size-4" /> Courses</div>
      <div className="ml-5 flex items-center gap-2 rounded-lg bg-accent px-2 py-1.5 text-accent-fg">
        <FolderOpen className="size-4" /> Elzero1
        <ChevronRight className="ml-auto size-4" />
      </div>
      <div className="ml-5 flex items-center gap-2 px-2 py-1.5 text-muted"><Folder className="size-4" /> Algorithms</div>
    </div>
  );
}

export function SaveMock() {
  return (
    <div className={`${frame} gap-3`} aria-hidden>
      <div className="flex items-center justify-between text-sm">
        <span>Saving 12 videos</span>
        <span className="flex items-center gap-1 text-ok"><CheckCircle2 className="size-4" /> Done</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full rounded-full bg-accent"
          initial={{ width: "4%" }}
          animate={{ width: ["4%", "100%", "100%", "4%"] }}
          transition={{ duration: 6, repeat: Infinity, times: [0, 0.6, 0.9, 1], ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
