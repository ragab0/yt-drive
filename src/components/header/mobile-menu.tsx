"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useActiveJobCount } from "@/hooks/use-active-job-count";
import { navLinks } from "@/constants";

export default function MobileMenu() {
  const pathname = usePathname();
  const activeCount = useActiveJobCount();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-line/60 hover:text-fg md:hidden"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-b border-line bg-bg md:hidden"
          >
            <ul className="container space-y-1 py-3">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === href ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-line/60",
                      pathname === href && "bg-line/60"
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
    </>
  );
}
