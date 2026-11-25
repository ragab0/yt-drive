"use client";

import { motion } from "motion/react";

type Props = { className?: string };
const stroke = { stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const FOLDER = "M52 70a8 8 0 0 1 8-8h32l10 12h78a8 8 0 0 1 8 8v62a8 8 0 0 1-8 8H60a8 8 0 0 1-8-8z";

function Play({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y}v14l12-7z`} fill="var(--accent-fg)" />;
}

/** 404: a sad folder, its video wandering off. */
export function LostFolder({ className }: Props) {
  return (
    <svg viewBox="0 0 240 180" fill="none" className={className} role="img" aria-label="A folder looking for a lost video">
      <ellipse cx="120" cy="166" rx="74" ry="7" fill="var(--line)" />
      <path d={FOLDER} fill="var(--surface)" {...stroke} />
      <circle cx="104" cy="116" r="3.5" fill="currentColor" />
      <circle cx="138" cy="116" r="3.5" fill="currentColor" />
      <path d="M110 138c6-6 16-6 22 0" {...stroke} />
      <path d="M96 60c2-22 14-34 32-38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 8" />
      <motion.g
        animate={{ y: [0, -9, 0], rotate: [-8, -3, -8] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "160px 40px" }}
      >
        <rect x="132" y="16" width="56" height="38" rx="9" fill="var(--accent)" />
        <Play x={154} y={27} />
      </motion.g>
    </svg>
  );
}

/** Error: a film frame with a crack that keeps drawing itself. */
export function BrokenFrame({ className }: Props) {
  return (
    <svg viewBox="0 0 240 180" fill="none" className={className} role="img" aria-label="A cracked video frame">
      <ellipse cx="120" cy="166" rx="74" ry="7" fill="var(--line)" />
      <rect x="44" y="32" width="152" height="112" rx="16" fill="var(--surface)" {...stroke} />
      {[48, 72, 96, 120].map((y) => (
        <g key={y}>
          <rect x="54" y={y} width="7" height="10" rx="2" fill="var(--line)" />
          <rect x="179" y={y} width="7" height="10" rx="2" fill="var(--line)" />
        </g>
      ))}
      <motion.path
        d="M126 32l-12 30 18 12-16 32 10 38"
        {...stroke}
        strokeWidth={3.5}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.35, 0.8, 1], ease: "easeInOut" }}
      />
      {[[70, 62], [168, 118], [160, 52]].map(([cx, cy], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r="4"
          fill="var(--accent)"
          animate={{ scale: [1, 1.7, 1], opacity: [0.9, 0.3, 0.9] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}
    </svg>
  );
}

/** Loading: a video card travelling into a folder, on repeat. */
export function Transfer({ className }: Props) {
  return (
    <svg viewBox="0 0 240 180" fill="none" className={className} role="img" aria-label="A video moving into a folder">
      <ellipse cx="120" cy="160" rx="84" ry="6" fill="var(--line)" />
      <path d="M52 92h106" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 8" />
      <motion.g
        animate={{ x: [0, 98, 98], opacity: [0, 1, 0], scale: [0.9, 1, 0.6] }}
        transition={{ duration: 2.4, repeat: Infinity, times: [0, 0.7, 1], ease: "easeInOut" }}
        style={{ transformOrigin: "50px 92px" }}
      >
        <rect x="26" y="72" width="52" height="40" rx="9" fill="var(--accent)" />
        <Play x={46} y={85} />
      </motion.g>
      <path d="M150 78a7 7 0 0 1 7-7h24l8 10h28a7 7 0 0 1 7 7v50a7 7 0 0 1-7 7h-60a7 7 0 0 1-7-7z" fill="var(--surface)" {...stroke} />
    </svg>
  );
}

/** Empty state: an open folder with a bobbing plus. */
export function EmptyFolder({ className }: Props) {
  return (
    <svg viewBox="0 0 240 180" fill="none" className={className} role="img" aria-label="An empty folder">
      <ellipse cx="120" cy="166" rx="74" ry="7" fill="var(--line)" />
      <path d={FOLDER} fill="var(--surface)" {...stroke} />
      <path d="M52 92h144" {...stroke} />
      <motion.g animate={{ y: [0, -7, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}>
        <circle cx="120" cy="50" r="18" fill="var(--accent)" />
        <path d="M120 42v16M112 50h16" stroke="var(--accent-fg)" strokeWidth="3" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}
