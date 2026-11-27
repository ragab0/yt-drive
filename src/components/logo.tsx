/** A folder with a play button cut into it: video in, Drive out. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
      <path
        d="M3.5 9.5A3.5 3.5 0 0 1 7 6h5.2c.9 0 1.7.4 2.2 1.1L15.6 9H25a3.5 3.5 0 0 1 3.5 3.5V23A3.5 3.5 0 0 1 25 26.5H7A3.5 3.5 0 0 1 3.5 23z"
        fill="currentColor"
      />
      <path
        d="M13.2 13.6v6.8a.9.9 0 0 0 1.35.78l5.7-3.4a.9.9 0 0 0 0-1.54l-5.7-3.42a.9.9 0 0 0-1.35.78z"
        fill="var(--bg)"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-8" />
      <span className="font-serif text-2xl font-bold tracking-tight">
        LabTrans
      </span>
    </span>
  );
}
