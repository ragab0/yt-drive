import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";
type StyleOpts = { variant?: Variant; size?: Size; className?: string };

/** One hover behaviour everywhere: a soft colour change. No shadows, no movement. */
export function buttonStyles({ variant = "primary", size = "md", className }: StyleOpts = {}) {
  return cn(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium",
    "transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50",
    size === "sm" && "h-9 px-4 text-sm",
    size === "md" && "h-11 px-5 text-sm",
    size === "lg" && "h-12 px-7 text-base",
    variant === "primary" && "bg-accent text-accent-fg hover:bg-accent/85",
    variant === "secondary" && "border border-line bg-surface hover:bg-line/60",
    variant === "ghost" && "text-muted hover:bg-line/60 hover:text-fg",
    className,
  );
}

export function Button({ variant, size, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & StyleOpts) {
  return <button className={buttonStyles({ variant, size, className })} {...props} />;
}
