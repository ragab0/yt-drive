import { request, BASE_API } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { parseSession } from "./auth.helpers";
import type { Session } from "./auth.types";

export async function getSession(): Promise<Session> {
  try {
    return parseSession(await request("/auth/me"));
  } catch (e) {
    if (e instanceof ApiError && e.isUnauthorized)
      return { authenticated: false };
    throw e;
  }
}

export const logout = () => request<void>("/auth/logout", { method: "POST" });

/** A full-page navigation: the backend answers with a redirect to Google. */
export const GOOGLE_LOGIN_URL = `${BASE_API ?? ""}/api/auth/google`;
