import { describe, expect, it } from "vitest";
import { ApiError, messageFromBody } from "../api/errors";
import { normalizeJobState } from "../job/job.helpers";

describe("errors", () => {
  it("reads NestJS error bodies", () => {
    expect(messageFromBody({ statusCode: 400, message: "bad url" })).toBe(
      "bad url"
    );
    expect(messageFromBody({ message: ["a", "b"] })).toBe("a b");
    expect(messageFromBody(null)).toBeUndefined();
  });
  it("retries only transient failures", () => {
    expect(new ApiError("network", "x").retryable).toBe(true);
    expect(new ApiError("http", "x", 503).retryable).toBe(true);
    expect(new ApiError("http", "x", 400).retryable).toBe(false);
    expect(new ApiError("http", "x", 401).isUnauthorized).toBe(true);
  });
  it("normalizes job states", () => {
    expect(normalizeJobState("waiting")).toBe("queued");
    expect(normalizeJobState("Completed")).toBe("completed");
    expect(normalizeJobState("failed")).toBe("failed");
  });
});
