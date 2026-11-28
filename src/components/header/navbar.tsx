"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useActiveJobCount } from "@/hooks/use-active-job-count";
import { navLinks } from "@/constants";

export default function Navbar() {
  const pathname = usePathname();
  const activeCount = useActiveJobCount();

  return (
    <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
      {navLinks.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors",
              active ? "text-fg" : "text-muted hover:text-fg"
            )}
          >
            {label}
            {href === "/downloads" && activeCount > 0 && (
              <span
                className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-accent text-[10px] font-medium text-accent-fg"
                aria-label={`${activeCount} running`}
              >
                {activeCount}
              </span>
            )}
            {active && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 -z-10 rounded-full bg-line/70"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
