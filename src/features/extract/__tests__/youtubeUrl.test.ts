import { describe, expect, it } from "vitest";
import { normalizeYouTubeUrl } from "../extract.helpers";

describe("normalizeYouTubeUrl", () => {
  it.each([
    "https://www.youtube.com/watch?v=ug0L5S2Qzwg",
    "youtu.be/ug0L5S2Qzwg",
    "https://www.youtube.com/playlist?list=PLDoPjvoNmBAz0dbUTpK6KMc1YPfyYSFuO",
    "https://www.youtube.com/shorts/abc123",
    "https://m.youtube.com/live/abc123",
  ])("accepts %s", (input) =>
    expect(normalizeYouTubeUrl(input)).not.toBeNull()
  );

  it.each([
    "",
    "hello",
    "https://vimeo.com/123",
    "https://www.youtube.com/",
    "https://evil.com/?v=youtube.com",
  ])("rejects %j", (input) => expect(normalizeYouTubeUrl(input)).toBeNull());
});
