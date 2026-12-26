"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getApiUrl } from "@/lib/api";
import { LOGIN_PATH, safeNextPath, SESSION_COOKIE, sessionCookieOptions } from "@/lib/session";

export type LoginState = {
  email: string;
  errors: { email?: string; password?: string };
};

const API_DOWN = "Inloggen lukt nu niet, probeer het later opnieuw";

/** Logs in on the API and keeps the token in the cookie. The messages are those of the legacy site. */
export async function login(_state: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("wachtwoord") ?? "").trim();
  const errors: LoginState["errors"] = {};

  if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
    errors.email = "Geen e-mailadres";
  }

  if (!password) {
    errors.password = "Geen wachtwoord";
  }

  if (errors.email || errors.password) {
    return { email, errors };
  }

  const result = await requestToken(email, password);

  if ("errors" in result) {
    return { email, errors: result.errors };
  }

  (await cookies()).set(SESSION_COOKIE, result.token, sessionCookieOptions);

  redirect(safeNextPath(form.get("next")));
}

/** Revokes the token and removes the cookie. Also logs out here when the API can't be reached. */
export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    try {
      await fetch(`${await getApiUrl()}/api/logout`, {
        method: "POST",
        headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(5000),
      });
    } catch (error) {
      console.error("Logout: the token could not be revoked", error);
    }
  }

  cookieStore.delete(SESSION_COOKIE);

  redirect(LOGIN_PATH);
}

async function requestToken(
  email: string,
  password: string,
): Promise<{ token: string } | { errors: LoginState["errors"] }> {
  const requestHeaders: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  const ip = await visitorIp();

  // The API counts failed logins per IP address. It only trusts this header from TRUSTED_PROXIES.
  if (ip) {
    requestHeaders["X-Forwarded-For"] = ip;
  }

  try {
    const response = await fetch(`${await getApiUrl()}/api/login`, {
      method: "POST",
      headers: requestHeaders,
      body: JSON.stringify({ email, password }),
      signal: AbortSignal.timeout(10_000),
    });

    if (response.status === 429) {
      return { errors: { email: "Geblokkeerd" } };
    }

    if (response.status === 401 || response.status === 422) {
      return { errors: { password: "Fout wachtwoord" } };
    }

    if (response.ok) {
      const token = (await response.json())?.data?.token;

      if (typeof token === "string" && token) {
        return { token };
      }
    }

    console.error(`Login: unexpected answer from the API, status ${response.status}`);
  } catch (error) {
    console.error("Login: the API can't be reached", error);
  }

  return { errors: { password: API_DOWN } };
}

/** The last address is the one our own web server added; anything before it can be made up. */
async function visitorIp(): Promise<string | undefined> {
  return (await headers()).get("x-forwarded-for")?.split(",").at(-1)?.trim();
}
