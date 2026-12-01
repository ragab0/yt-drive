import { ListVideo, Smartphone, Video } from "lucide-react";

const KINDS = [
  { icon: Video, label: "Videos" },
  { icon: ListVideo, label: "Playlists" },
  { icon: Smartphone, label: "Shorts" },
];

export function SupportedLinks() {
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Supported links">
      {KINDS.map(({ icon: Icon, label }) => (
        <li key={label}>
          <button
            type="button"
            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-transparent p-1.5 text-sm font-medium text-muted transition-colors hover:bg-line/40"
          >
            <Icon className="size-4" aria-hidden />
            <span className="leading-5">{label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
