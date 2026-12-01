"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronRight,
  Folder,
  FolderOpen,
  FolderPlus,
  HardDrive,
  Trash2,
} from "lucide-react";
import { normalizeDrivePath } from "@/features/folders/folders.helpers";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/stores/appStore";
import { buildTree, type FolderNode } from "./folderTree";
import { FolderStack } from "./folderStack";
import { PathCrumbs } from "./pathCrumbs";

type Ctx = {
  value: string;
  collapsed: Set<string>;
  adding: string | null;
  confirming: string | null;
  onSelect: (path: string) => void;
  onToggle: (path: string) => void;
  onAdd: (path: string | null) => void;
  onCreate: (parent: string, name: string) => string | null;
  onAskRemove: (path: string | null) => void;
  onRemove: (path: string) => void;
};

const iconBtn =
  "grid size-7 shrink-0 place-items-center rounded-lg transition-colors hover:bg-line/60 focus-visible:opacity-100";

function NewFolderForm({
  parent,
  depth,
  ctx,
}: {
  parent: string;
  depth: number;
  ctx: Ctx;
}) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    setError(ctx.onCreate(parent, name));
  }

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      style={{ paddingLeft: depth * 16 + 36 }}
    >
      <div className="py-1.5 pr-1">
        <input
          autoFocus
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError(null);
          }}
          onKeyDown={(e) => e.key === "Escape" && ctx.onAdd(null)}
          onBlur={() => !name && ctx.onAdd(null)}
          placeholder="Folder name, then Enter"
          aria-label="New folder name"
          aria-invalid={Boolean(error)}
          className="w-full rounded-lg border border-line bg-bg px-3 py-1.5 text-sm outline-none transition-colors focus:border-fg/60"
        />
        {error && (
          <p role="alert" className="mt-1 text-xs text-danger">
            {error}
          </p>
        )}
      </div>
    </motion.form>
  );
}

function Row({
  node,
  depth,
  ctx,
}: {
  node: FolderNode;
  depth: number;
  ctx: Ctx;
}) {
  const selected = node.path === ctx.value;
  const hasKids = node.children.length > 0;
  const open = !ctx.collapsed.has(node.path);
  const confirming = ctx.confirming === node.path;

  return (
    <li>
      <div
        className={cn(
          "group flex h-10 items-center rounded-xl pr-1 transition-colors duration-150",
          selected ? "bg-accent text-accent-fg" : "hover:bg-line/60",
        )}
        style={{ paddingLeft: depth * 16 + 4 }}
      >
        <button
          type="button"
          onClick={() => ctx.onToggle(node.path)}
          aria-label={open ? `Collapse ${node.name}` : `Expand ${node.name}`}
          className={cn(
            iconBtn,
            "hover:bg-transparent",
            !hasKids && "invisible",
          )}
        >
          <ChevronRight
            className={cn(
              "size-4 transition-transform duration-200",
              open && "rotate-90",
            )}
          />
        </button>

        {confirming ? (
          <>
            <span className="min-w-0 flex-1 truncate text-sm">
              Remove &ldquo;{node.name}&rdquo; from this list?
            </span>
            <button
              type="button"
              onClick={() => ctx.onRemove(node.path)}
              className="rounded-lg px-2 py-1 text-xs font-medium transition-colors hover:bg-danger/15 hover:text-danger"
            >
              Remove
            </button>
            <button
              type="button"
              onClick={() => ctx.onAskRemove(null)}
              className="rounded-lg px-2 py-1 text-xs transition-colors hover:bg-line/60"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => ctx.onSelect(node.path)}
              aria-current={selected ? "true" : undefined}
              className="flex min-w-0 flex-1 items-center gap-2 py-2 text-left text-sm"
            >
              {selected ? (
                <FolderOpen className="size-4 shrink-0" />
              ) : (
                <Folder className="size-4 shrink-0" />
              )}
              <span className="truncate">{node.name}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                ctx.onAdd(ctx.adding === node.path ? null : node.path)
              }
              aria-label={`New folder inside ${node.name}`}
              title="New folder inside"
              className={cn(iconBtn, "md:opacity-0 md:group-hover:opacity-100")}
            >
              <FolderPlus className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => ctx.onAskRemove(node.path)}
              aria-label={`Remove ${node.name} from the list`}
              title="Remove from this list (nothing is deleted in Drive)"
              className={cn(iconBtn, "md:opacity-0 md:group-hover:opacity-100")}
            >
              <Trash2 className="size-4" />
            </button>
          </>
        )}
      </div>
      <AnimatePresence initial={false}>
        {ctx.adding === node.path && (
          <NewFolderForm
            key="new"
            parent={node.path}
            depth={depth + 1}
            ctx={ctx}
          />
        )}
      </AnimatePresence>
      {hasKids && open && (
        <ul>
          {node.children.map((c) => (
            <Row key={c.path} node={c} depth={depth + 1} ctx={ctx} />
          ))}
        </ul>
      )}
    </li>
  );
}

type Props = {
  value: string;
  onChange: (path: string) => void;
  thumbs: string[];
  count: number;
};

export function FolderPicker({ value, onChange, thumbs, count }: Props) {
  const known = useAppStore((s) => s.folders);
  const addFolder = useAppStore((s) => s.addFolder);
  const removeFolder = useAppStore((s) => s.removeFolder);
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [adding, setAdding] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);

  const tree = useMemo(
    () => buildTree(value ? [...known, value] : known),
    [known, value],
  );

  const ctx: Ctx = {
    value,
    collapsed,
    adding,
    confirming,
    onSelect: onChange,
    onToggle: (p) =>
      setCollapsed((prev) => {
        const next = new Set(prev);
        if (!next.delete(p)) next.add(p);
        return next;
      }),
    onAdd: (p) => {
      setConfirming(null);
      setAdding(p);
    },
    onAskRemove: (p) => {
      setAdding(null);
      setConfirming(p);
    },
    onRemove: (path) => {
      removeFolder(path);
      setConfirming(null);
      if (value === path || value.startsWith(path + "/")) {
        const left = useAppStore.getState().folders;
        const parent = path.split("/").slice(0, -1).join("/");
        onChange(left.includes(parent) ? parent : (left[0] ?? ""));
      }
    },
    onCreate: (parent, name) => {
      const clean = name.trim();
      if (!clean || clean.includes("/") || clean.includes("\\"))
        return "Use a plain folder name, without slashes.";
      const full = normalizeDrivePath(
        `${parent === "/" ? "" : parent}/${clean}`,
      );
      if (!full) return 'Names can\'t contain < > : " | ? * or be "." / "..".';
      addFolder(full);
      onChange(full);
      setAdding(null);
      setCollapsed((prev) => {
        const next = new Set(prev);
        next.delete(parent);
        return next;
      });
      return null;
    },
  };

  return (
    <div className="grid gap-4 md:grid-cols-[1.1fr_1fr]">
      {/* Fixed height: adding or removing folders never resizes the page. */}
      <div className="flex h-80 flex-col rounded-2xl border border-line p-2">
        <div className="flex h-10 items-center gap-2 px-2 text-sm text-muted">
          <HardDrive className="size-4" aria-hidden />
          <span className="flex-1">My Drive</span>
          <button
            type="button"
            onClick={() => ctx.onAdd(adding === "/" ? null : "/")}
            aria-label="New folder in My Drive"
            title="New folder in My Drive"
            className={cn(iconBtn, "hover:text-fg")}
          >
            <FolderPlus className="size-4" />
          </button>
        </div>
        <AnimatePresence initial={false}>
          {adding === "/" && (
            <NewFolderForm key="root-new" parent="/" depth={0} ctx={ctx} />
          )}
        </AnimatePresence>
        <ul
          className="min-h-0 flex-1 overflow-y-auto"
          aria-label="Drive folders"
        >
          {tree.map((n) => (
            <Row key={n.path} node={n} depth={0} ctx={ctx} />
          ))}
          {tree.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted">
              No folders yet. Use the folder-plus button above to create one.
            </li>
          )}
        </ul>
      </div>

      <div className="flex h-80 flex-col justify-between rounded-2xl border border-dashed border-line p-5">
        <PathCrumbs path={value} />
        <FolderStack
          key={value}
          name={value.split("/").filter(Boolean).pop() ?? ""}
          thumbs={thumbs}
          count={count}
        />
      </div>
    </div>
  );
}
