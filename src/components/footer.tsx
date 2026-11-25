import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-x flex flex-wrap items-center justify-between gap-2 py-6 text-sm text-muted">
        <p>LabTrans · CSLabs</p>
        <p className="flex items-center gap-1.5">
          Made with <Heart className="size-3.5 fill-current text-danger" aria-label="love" /> by Ragab
        </p>
      </div>
    </footer>
  );
}
