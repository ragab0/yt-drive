import { ChevronRight, Folder, HardDrive } from "lucide-react";
import { cn } from "@/lib/utils";

/** "My Drive › Courses › Design" as little folder chips. */
export function PathCrumbs({ path, className }: { path: string; className?: string }) {
  const parts = path.split("/").filter(Boolean);
  return (
    <ol className={cn("flex flex-wrap items-center gap-1 text-sm", className)} aria-label={`Drive path ${path}`}>
      <li className="flex items-center gap-1.5 text-muted">
        <HardDrive className="size-3.5" aria-hidden /> My Drive
      </li>
      {parts.map((part, i) => (
        <li key={`${part}-${i}`} className="flex items-center gap-1">
          <ChevronRight className="size-3.5 text-muted" aria-hidden />
          <span className="flex items-center gap-1.5 rounded-md bg-line/70 px-2 py-0.5">
            <Folder className="size-3.5" aria-hidden />
            <span className="max-w-40 truncate">{part}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
