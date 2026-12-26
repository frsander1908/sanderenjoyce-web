import { type NextRequest, NextResponse } from "next/server";
import {
  LOGIN_PATH,
  loginUrl,
  PATH_HEADER,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/session";

/**
 * The whole site is behind login. This only checks that there is a cookie; the API decides whether
 * the token is still valid (see apiGet()).
 */
export function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const isGet = request.method === "GET";

  if (pathname === LOGIN_PATH) {
    // The API refused the token: forget it, otherwise the visitor is sent back and forth.
    if (token && isGet && searchParams.has("verlopen")) {
      const response = NextResponse.next();
      response.cookies.delete(SESSION_COOKIE);
      return response;
    }

    return token && isGet
      ? NextResponse.redirect(new URL("/", request.url))
      : NextResponse.next();
  }

  // A server action answers in its own format, which a redirect here would break. Actions that need
  // a login get a 401 from the API themselves.
  if (!token && !isGet && request.headers.has("next-action")) {
    return NextResponse.next();
  }

  if (!token) {
    // 303: a form that was sent without a login becomes a normal visit to the login page.
    return NextResponse.redirect(new URL(loginUrl(pathname + search), request.url), 303);
  }

  const headers = new Headers(request.headers);
  headers.set(PATH_HEADER, pathname + search);

  const response = NextResponse.next({ request: { headers } });

  // Start the 3 days again, only when a page is opened. A prefetch in the background could otherwise
  // put the cookie back just after logging out.
  if (isGet && request.headers.get("sec-fetch-dest") === "document") {
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|favicon.ico).*)"],
};
