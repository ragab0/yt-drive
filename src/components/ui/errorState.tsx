"use client";

import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { BrokenFrame } from "@/components/illustrations";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  title?: string;
  message: string;
  detail?: string;
  /** Extra node beside the retry button (e.g. a "Connect Drive" CTA). */
  action?: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  /** Compact inline row for tight spots (e.g. under a form) instead of the illustrated block. */
  compact?: boolean;
  className?: string;
};

/** The one place we render a "something went wrong" state. */
export function ErrorState({
  title,
  message,
  detail,
  action,
  onRetry,
  retryLabel = "Try again",
  compact = false,
  className,
}: Props) {
  if (compact) {
    return (
      <p
        role="alert"
        className={cn("flex items-center gap-2 text-sm text-danger", className)}
      >
        <AlertCircle className="size-4 shrink-0" aria-hidden />
        {message}
      </p>
    );
  }

  return (
    <div
      role="alert"
      className={cn("flex flex-col items-center gap-2 text-center", className)}
    >
      <BrokenFrame className="w-40 text-fg" />
      {title && <p className="font-serif text-xl">{title}</p>}
      <p className="max-w-md text-sm text-muted">{message}</p>
      {detail && (
        <details className="max-w-md text-xs text-muted">
          <summary className="cursor-pointer hover:text-fg">
            Technical details
          </summary>
          <p className="mt-1 break-words text-left font-mono">{detail}</p>
        </details>
      )}
      {(action || onRetry) && (
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {action}
          {onRetry && (
            <Button variant="secondary" size="sm" onClick={onRetry}>
              {retryLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
