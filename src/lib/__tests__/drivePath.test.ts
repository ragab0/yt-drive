import { describe, expect, it } from "vitest";
import { normalizeDrivePath } from "../../features/folders/folders.helpers";
import { buildTree } from "@/features/folders/folderTree";

describe("normalizeDrivePath", () => {
  it("cleans slashes and whitespace", () =>
    expect(normalizeDrivePath(" Courses//Elzero1/ ")).toBe("/Courses/Elzero1"));
  it("rejects empty, traversal and illegal characters", () => {
    for (const bad of ["", "/", "/a/../b", "/a/b?c", 'a"b'])
      expect(normalizeDrivePath(bad)).toBeNull();
  });
});

describe("buildTree", () => {
  it("merges shared parents and sorts", () => {
    const tree = buildTree(["/B/x", "/A", "/A/y", "/a/z"]);
    expect(tree.map((n) => n.name)).toEqual(["A", "B"]);
    expect(tree[0].children.map((n) => n.name)).toEqual(["y", "z"]);
  });
});
