/**
 * The login session: one httpOnly cookie with the API token (SAN-24). Shared by the proxy and the
 * server code; the browser can't read it.
 */
export const SESSION_COOKIE = "sej_token";

export const LOGIN_PATH = "/inloggen";

/** Set by the proxy, so server code knows which page to return to after logging in. */
export const PATH_HEADER = "x-current-path";

/** 3 days since the last visit, the same as the legacy site. The API token itself lasts a month. */
export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 3 * 24 * 60 * 60,
} as const;

/** The login page, which returns to `next` afterwards. */
export function loginUrl(next: string, expired = false): string {
  const params = new URLSearchParams();

  if (expired) {
    params.set("verlopen", "1");
  }

  if (next !== "/") {
    params.set("next", next);
  }

  const query = params.toString();

  return query ? `${LOGIN_PATH}?${query}` : LOGIN_PATH;
}

/** Only a path on this site, so a link to the login page can't send visitors to another site. */
export function safeNextPath(next: unknown): string {
  if (typeof next !== "string" || !next.startsWith("/")) {
    return "/";
  }

  const base = "http://site.invalid";
  const url = URL.canParse(next, base) ? new URL(next, base) : null;

  if (!url || url.origin !== base || url.pathname.startsWith("//") || url.pathname === LOGIN_PATH) {
    return "/";
  }

  return url.pathname + url.search;
}
