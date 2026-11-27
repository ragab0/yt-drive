import { describe, expect, it } from "vitest";
import {
  extractResultSchema,
  extractStatusSchema,
  downloadStatusSchema,
} from "../api/schemas";
import { listVideos, toDownloadVideo } from "../videos";
import { extractVideoId } from "../youtube-url";

describe("lenient job schemas", () => {
  it("accepts nulls and unknown result types", () => {
    const parsed = extractStatusSchema.parse({
      id: 13,
      state: "completed",
      data: { url: "https://youtu.be/x" },
      failedReason: null,
      result: {
        type: "short",
        id: null,
        title: "T",
        videoId: "abc",
        thumbnail: null,
        duration: null,
        videos: null,
      },
    });
    expect(parsed.id).toBe("13");
    expect(parsed.result?.type).toBe("video");
    expect(parsed.result?.thumbnail).toBeUndefined();
  });
  it("reads download progress", () => {
    expect(
      downloadStatusSchema.parse({ id: "1", state: "active", progress: 42 })
        .progress,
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
      }).progress,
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
      }).result?.results,
    ).toEqual([]);
  });
});

describe("listVideos / download body", () => {
  it("builds { id, title, url } for a playlist", () => {
    const result = extractResultSchema.parse({
      type: "playlist",
      title: "P",
      videos: [
        { id: "a1", title: "One", thumbnail: "t", duration: 5, url: null },
      ],
    });
    const [v] = listVideos(result, "https://youtube.com/playlist?list=1");
    expect(toDownloadVideo(v)).toEqual({
      id: "a1",
      title: "One",
      url: "https://www.youtube.com/watch?v=a1",
      thumbnail: "t",
      duration: 5,
      index: 1,
    });
  });
  it("falls back to the submitted url for a single video", () => {
    const result = extractResultSchema.parse({ type: "video", title: "Solo" });
    expect(
      listVideos(result, "https://www.youtube.com/watch?v=ug0L5S2Qzwg")[0].id,
    ).toBe("ug0L5S2Qzwg");
  });
  it("extracts ids from common link shapes", () => {
    expect(extractVideoId("https://youtu.be/abc123")).toBe("abc123");
    expect(extractVideoId("https://www.youtube.com/shorts/xyz789")).toBe(
      "xyz789",
    );
    expect(extractVideoId("nope")).toBeUndefined();
  });
});
