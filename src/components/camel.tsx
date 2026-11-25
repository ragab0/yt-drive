"use client";

import { motion } from "motion/react";

/** The LabTrans traveller: a camel carrying a video from YouTube to Drive. */
export function Camel({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 128 96"
      className={className}
      fill="currentColor"
      aria-hidden
      animate={{ y: [0, -2.5, 0] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M22 44C22 38 28 35 34 35C40 35 42 22 52 22C62 22 64 36 72 36C78 36 80 33 82 28C85 20 86 14 90 12C93 10.5 98 10 102 10C108 10 113 12 113 15.5C113 18 110 19.5 107 19.5C103 19.5 100 20 98 22C96 26 95 32 94 38C93 44 93 50 92 54L92 56C92 60 89 62 86 62L36 62C26 62 20 57 20 50C20 47 21 45 22 44Z" />
      <path d="M91 11l1-6 4 5z" />
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="4.2" d="M33 60l1 12-1 12M45 60l1 11 1 13M77 60l1 11-1 13M88 60l1 11 3 13" />
        <path strokeWidth="2.6" d="M21 44c-5 2-7 7-6 12" />
      </g>
      <circle cx="104" cy="14" r="1.5" fill="var(--bg)" />
    </motion.svg>
  );
}
