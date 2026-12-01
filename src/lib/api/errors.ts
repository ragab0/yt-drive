export type ApiErrorKind =
  | "network"
  | "timeout"
  | "aborted"
  | "http"
  | "parse"
  | "job"
  | "unknown";

export class ApiError extends Error {
  constructor(
    public readonly kind: ApiErrorKind,
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }

  /** Worth retrying automatically (transient problems only). */
  get retryable() {
    return (
      this.kind === "network" ||
      this.kind === "timeout" ||
      (this.kind === "http" &&
        (this.status === 502 || this.status === 503 || this.status === 504))
    );
  }

  get isUnauthorized() {
    return this.kind === "http" && this.status === 401;
  }

  /** Technical one-liner for the "details" disclosure. */
  get detail(): string {
    return `${this.kind}${this.status ? ` ${this.status}` : ""}: ${
      this.message
    }`.slice(0, 600);
  }

  /** Plain-language message that is safe to show to people. */
  get userMessage(): string {
    switch (this.kind) {
      case "network":
        return "Can't reach the server. Check your connection and try again.";
      case "timeout":
        return "The server is taking too long to answer. It may still be waking up. Try again in a moment.";
      case "parse":
        return "The server sent a response we couldn't understand. Try again shortly.";
      case "job":
        return this.message;
      case "aborted":
        return "The request was cancelled.";
      case "unknown":
        return "Something unexpected went wrong. Try again.";
    }
    if (this.status === 401) return "Connect your Google account to continue.";
    if (this.status === 403) return "Your account doesn't have access to that.";
    if (this.status === 404) return "We couldn't find that.";
    if (this.status === 429)
      return "Too many requests. Wait a moment, then try again.";
    if (this.status && this.status >= 500)
      return "The server hit a problem. Try again shortly.";
    return this.message || "Something went wrong. Try again.";
  }
}

/** NestJS errors look like { statusCode, message: string | string[], error }. */
export function messageFromBody(body: unknown): string | undefined {
  if (!body || typeof body !== "object") return undefined;
  const message = (body as { message?: unknown }).message;
  if (typeof message === "string") return message;
  if (Array.isArray(message))
    return message.filter((m) => typeof m === "string").join(" ");
  return undefined;
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  return new ApiError(
    "unknown",
    error instanceof Error ? error.message : "Unknown error",
  );
}

/** Retries transient failures (network, timeout, 5xx) up to `max` times. */
export function retryTransient(max: number) {
  return (count: number, e: Error) =>
    e instanceof ApiError && e.retryable && count < max;
}

/**
 * Retries a job-status poll. Same as {@link retryTransient}, except a 404 counts
 * as "not registered yet" and gets a few extra attempts.
 */
export function retryJobStatus(max: number, notFoundMax = 5) {
  return (count: number, e: Error) => {
    if (!(e instanceof ApiError)) return false;
    if (e.status === 404) return count < notFoundMax;
    return e.retryable && count < max;
  };
}
