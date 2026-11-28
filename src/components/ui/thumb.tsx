"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/** Thumbnail that quietly falls back to a grey block if the image can't load. */
export function Thumb({ src, className }: { src?: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <div className={cn("bg-line", className)} aria-hidden />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} className={cn("bg-line object-cover", className)} />
  );
}
