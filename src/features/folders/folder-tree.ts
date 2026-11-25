export type FolderNode = { name: string; path: string; children: FolderNode[] };

/** Turns flat paths ("/A/B", "/A/C") into a sorted tree. */
export function buildTree(paths: string[]): FolderNode[] {
  const root: FolderNode = { name: "", path: "/", children: [] };
  for (const full of paths) {
    const parts = full.split("/").filter(Boolean);
    let cur = root;
    parts.forEach((name, i) => {
      const path = "/" + parts.slice(0, i + 1).join("/");
      let node = cur.children.find((c) => c.path.toLowerCase() === path.toLowerCase());
      if (!node) {
        node = { name, path, children: [] };
        cur.children.push(node);
      }
      cur = node;
    });
  }
  const sort = (n: FolderNode) => {
    n.children.sort((a, b) => a.name.localeCompare(b.name));
    n.children.forEach(sort);
  };
  sort(root);
  return root.children;
}
