import axios, { AxiosError } from "axios";
import type { z } from "zod";
import { ApiError, messageFromBody, toApiError } from "./errors";

type RequestOptions<T> = {
  method?: "GET" | "POST";
  body?: unknown;
  schema?: z.ZodType<T>; // validates the response and gives `request` its return type
  signal?: AbortSignal; // lets TanStack Query cancel the request
  timeoutMs?: number;
};

/** 1. Our main instance */

export const BASE_API = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
const http = axios.create({
  baseURL: `${BASE_API}/api`,
  withCredentials: Boolean(BASE_API),
  timeout: 20_000,
});

// Turns anything axios can throw into our ApiError.
function fromAxiosError(error: unknown): ApiError {
  if (!axios.isAxiosError(error)) return toApiError(error);

  if (axios.isCancel(error))
    return new ApiError("aborted", "Request cancelled");

  if (
    error.code === AxiosError.ECONNABORTED ||
    error.code === AxiosError.ETIMEDOUT
  ) {
    return new ApiError("timeout", "Request timed out");
  }

  // The server answered with a 4xx/5xx.
  if (error.response) {
    const { status, statusText, data } = error.response;
    return new ApiError("http", messageFromBody(data) ?? statusText, status);
  }

  // No response at all: offline, DNS failure, connection refused...
  return new ApiError("network", error.message);
}

/** 2. Our response interceptor: Every failed request leaves this client as an ApiError, so callers never see axios types. */
http.interceptors.response.use(undefined, (error) =>
  Promise.reject(fromAxiosError(error)),
);

/** 3. Our API client. */
export async function request<T = unknown>(
  path: string,
  opts: RequestOptions<T> = {},
): Promise<T> {
  const { method = "GET", body, schema, signal, timeoutMs } = opts;

  const res = await http.request({
    url: path,
    method,
    data: body,
    signal,
    timeout: timeoutMs,
  });

  if (!schema) return (res.status === 204 ? undefined : res.data) as T;

  const parsed = schema.safeParse(res.data);
  if (!parsed.success)
    throw new ApiError("parse", parsed.error.message, res.status);
  return parsed.data;
}
