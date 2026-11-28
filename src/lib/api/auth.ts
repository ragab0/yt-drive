import { request, BASE_API } from "./client";
import { ApiError } from "./errors";

export type Session = {
  authenticated: boolean;
  name?: string;
  email?: string;
  picture?: string;
};

// GET /auth/me is documented only as "user info or unauthenticated status",
// so parsing is deliberately tolerant of a few common shapes.
function parseSession(raw: unknown): Session {
  const root = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;
  const user = (
    root.user && typeof root.user === "object" ? root.user : root
  ) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

  const name = str(user.name) ?? str(user.displayName);
  const email = str(user.email);
  const picture = str(user.picture) ?? str(user.avatar);
  const authenticated =
    typeof root.authenticated === "boolean"
      ? root.authenticated
      : Boolean(name || email || user.id);

  return { authenticated, name, email, picture };
}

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
