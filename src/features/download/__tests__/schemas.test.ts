import { describe, expect, it } from "vitest";
import { downloadStatusSchema } from "../download.schemas";

describe("download schemas", () => {
  it("reads download progress", () => {
    expect(
      downloadStatusSchema.parse({ id: "1", state: "active", progress: 42 })
        .progress
    ).toEqual({
      percent: 42,
      currentVideo: undefined,
      currentVideoId: undefined,
      videoPercent: undefined,
      processed: [],
    });
    expect(
      downloadStatusSchema.parse({
        id: "1",
        state: "active",
        progress: {
          percent: 75,
          currentVideo: "V",
          currentVideoId: "v1",
          videoPercent: 50,
          processed: [{ id: "v1", status: "success" }],
        },
      }).progress
    ).toEqual({
      percent: 75,
      currentVideo: "V",
      currentVideoId: "v1",
      videoPercent: 50,
      processed: [{ id: "v1", status: "success" }],
    });
    expect(
      downloadStatusSchema.parse({
        id: "1",
        state: "completed",
        result: { folderId: "x", results: null },
      }).result?.results
    ).toEqual([]);
  });
});
