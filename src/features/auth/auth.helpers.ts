import type { Session } from "./auth.types";

// GET /auth/me is documented only as "user info or unauthenticated status",
// so parsing is deliberately tolerant of a few common shapes.
export function parseSession(raw: unknown): Session {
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
