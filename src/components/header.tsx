"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { SessionMenu } from "@/features/auth/session-menu";
import { cn } from "@/lib/utils";
import { isActiveJob, useJobsStore } from "@/stores/jobs-store";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/", label: "Save" },
  { href: "/downloads", label: "Downloads" },
  { href: "/how-it-works", label: "How it works" },
];

export function Header() {
  const pathname = usePathname();
  const activeCount = useJobsStore((s) => s.jobs.filter(isActiveJob).length);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 4));
  useEffect(() => setOpen(false), [pathname]);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
      className={cn(
        "sticky top-0 z-40 border-b bg-bg/90 backdrop-blur transition-colors duration-200 border-line",
      )}
    >
      {/* Three equal-ish columns keep the nav centred however wide the right side gets. */}
      <div className="container-x grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-6">
        <Link
          href="/"
          aria-label="LabTrans home"
          className="justify-self-start"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors",
                  active ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {label}
                {href === "/downloads" && activeCount > 0 && (
                  <span
                    className="absolute -right-0 -top-0 grid size-4 place-items-center rounded-full bg-accent text-[10px] font-medium text-accent-fg"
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

        <div className="col-start-3 flex items-center gap-1 justify-self-end sm:gap-2">
          <ThemeToggle />
          <SessionMenu />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-line/60 hover:text-fg md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Overlays the page instead of pushing it down. */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-b border-line bg-bg md:hidden"
          >
            <ul className="container-x space-y-1 py-3">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-line/60",
                      pathname === href && "bg-line/60",
                    )}
                  >
                    {label}
                    {href === "/downloads" && activeCount > 0 && (
                      <span className="text-xs text-muted">
                        {activeCount} running
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
