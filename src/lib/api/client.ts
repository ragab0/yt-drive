import type { z } from "zod";
import { ApiError, messageFromBody } from "./errors";

// Same-origin by default: Next proxies /api/* to the backend (see next.config.ts).
const BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

type RequestOptions<T> = {
  method?: "GET" | "POST";
  body?: unknown;
  schema?: z.ZodType<T>;
  signal?: AbortSignal;
  timeoutMs?: number;
};

export async function request<T = unknown>(path: string, opts: RequestOptions<T> = {}): Promise<T> {
  const { method = "GET", body, schema, signal, timeoutMs = 20_000 } = opts;
  const timeout = AbortSignal.timeout(timeoutMs);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;

  let res: Response;
  try {
    res = await fetch(`${BASE}/api${path}`, {
      method,
      credentials: BASE ? "include" : "same-origin",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: combined,
    });
  } catch (e) {
    if (signal?.aborted) throw new ApiError("aborted", "Request cancelled");
    if (timeout.aborted) throw new ApiError("timeout", "Request timed out");
    throw new ApiError("network", e instanceof Error ? e.message : "Network error");
  }

  if (!res.ok) {
    const errorBody = await res.json().catch(() => null);
    throw new ApiError("http", messageFromBody(errorBody) ?? res.statusText, res.status);
  }

  if (res.status === 204) return undefined as T;

  const json: unknown = await res.json().catch(() => {
    throw new ApiError("parse", "Invalid JSON in response", res.status);
  });

  if (!schema) return json as T;
  const parsed = schema.safeParse(json);
  if (!parsed.success) throw new ApiError("parse", parsed.error.message, res.status);
  return parsed.data;
}
