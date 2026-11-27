"use client";

import { useState } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { LogOut } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Spinner } from "@/components/ui/loader";
import { GOOGLE_LOGIN_URL } from "@/lib/api/auth";
import { cn } from "@/lib/utils";
import { useLogout, useSession } from "./use-session";

export function ConnectDriveButton({ className }: { className?: string }) {
  return (
    <a
      href={GOOGLE_LOGIN_URL}
      className={buttonStyles({ size: "sm", className })}
    >
      Connect<span className="hidden sm:inline">&nbsp;Google Drive</span>
    </a>
  );
}

/** Profile picture, or the first letter of the name when there is none (or it fails to load). */
function Avatar({
  picture,
  label,
  className,
}: {
  picture?: string;
  label: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (picture && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={picture}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={cn("rounded-full object-cover", className)}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={cn(
        "grid place-items-center rounded-full bg-line font-medium text-fg",
        className,
      )}
    >
      {label.charAt(0).toUpperCase()}
    </span>
  );
}

export function SessionMenu() {
  const { data, isPending } = useSession();
  const logout = useLogout();

  if (isPending)
    return <div className="skeleton size-9 rounded-full sm:w-28" aria-hidden />;
  if (!data?.authenticated) return <ConnectDriveButton />;

  const name = data.name ?? data.email ?? "Account";
  const email = data.email && data.email !== name ? data.email : undefined;

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          aria-label="Account menu"
          className="grid size-9 place-items-center rounded-full border border-line hover:border-muted/60 data-[state=open]:border-fg/60 transition-colors duration-150 outline-hidden"
        >
          <Avatar
            picture={data.picture}
            label={name}
            className="size-7 text-xs"
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          collisionPadding={12}
          className="menu-content z-50 w-64 rounded-2xl border border-line bg-surface p-2"
        >
          <div className="flex items-center gap-3 px-3 py-3">
            <Avatar
              picture={data.picture}
              label={name}
              className="size-10 shrink-0 text-base"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{name}</p>
              {email && <p className="truncate text-xs text-muted">{email}</p>}
            </div>
          </div>

          <DropdownMenu.Separator className="my-1 h-px bg-line" />

          <DropdownMenu.Item
            disabled={logout.isPending}
            // Keep the menu open so the "Signing out" state stays visible until the session ends.
            onSelect={(e) => {
              e.preventDefault();
              logout.mutate();
            }}
            className="flex h-10 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm text-muted outline-none transition-colors data-[disabled]:pointer-events-none data-[highlighted]:bg-line/60 data-[highlighted]:text-fg"
          >
            {logout.isPending ? (
              <Spinner className="size-3.5" aria-hidden />
            ) : (
              <LogOut className="size-3.5" aria-hidden />
            )}
            {logout.isPending ? "Signing out" : "Sign out"}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
