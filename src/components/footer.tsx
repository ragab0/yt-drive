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
    </footer>
  );
}
