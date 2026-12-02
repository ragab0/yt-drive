import { Heart } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-6 mt-24 border-t border-line text-center mix-blend-normal">
      <p className="container text-center text-sm text-muted cursor-default font-semibold flex justify-center gap-1.5">
        Built with{" "}
        <Heart
          className="size-3.5 fill-current text-danger"
          aria-label="love"
        />{" "}
        by{" "}
        <Link
          href="https://ragab-eid.vercel.app"
          className="cursor-default"
          target="_blank"
        >
          Ragab
        </Link>
      </p>
      <nav
        aria-label="Legal"
        className="container mt-2 flex items-center justify-center gap-4 text-sm text-muted"
      >
        <Link href="/privacy" className="transition-colors hover:text-fg">
          Privacy
        </Link>
        <Link href="/terms" className="transition-colors hover:text-fg">
          Terms
        </Link>
      </nav>
    </footer>
  );
}
