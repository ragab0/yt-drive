"use client";

import { LogOut } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { GOOGLE_LOGIN_URL } from "@/lib/api/auth";
import { useLogout, useSession } from "./use-session";

export function ConnectDriveButton({ className }: { className?: string }) {
  return (
    <a href={GOOGLE_LOGIN_URL} className={buttonStyles({ size: "sm", className })}>
      Connect<span className="hidden sm:inline">&nbsp;Google Drive</span>
    </a>
  );
}

export function SessionMenu() {
  const { data, isPending } = useSession();
  const logout = useLogout();

  if (isPending) return <div className="h-9 w-24 skeleton sm:w-40 rounded-full" aria-hidden />;
  if (!data?.authenticated) return <ConnectDriveButton />;

  const label = data.name ?? data.email ?? "Account";
  return (
    <div className="flex items-center gap-2">
      <span className="flex items-center gap-2 text-sm text-muted">
        {data.picture ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={data.picture} alt="" referrerPolicy="no-referrer" className="size-7 rounded-full" />
        ) : (
          <span className="grid size-7 place-items-center rounded-full bg-line text-xs font-medium text-fg">
            {label.charAt(0).toUpperCase()}
          </span>
        )}
        <span className="hidden max-w-32 truncate sm:inline">{label}</span>
      </span>
      <button
        onClick={() => logout.mutate()}
        disabled={logout.isPending}
        aria-label="Sign out"
        title="Sign out"
        className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-fg disabled:opacity-50"
      >
        <LogOut className="size-4" />
      </button>
    </div>
  );
}
