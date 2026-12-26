import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { loginUrl, PATH_HEADER, safeNextPath, SESSION_COOKIE } from "@/lib/session";

/**
 * The base URL of the API, without a trailing slash. Read per request (connection()), so the same
 * build works with another API_URL. Server only: the browser never calls the API directly (SAN-24).
 */
export async function getApiUrl(): Promise<string> {
  await connection();

  const url = process.env.API_URL;

  if (!url) {
    throw new Error("API_URL is not set, see .env.example");
  }

  return url.replace(/\/+$/, "");
}

/**
 * Gets data from the API as the logged in visitor, e.g. apiGet("V1/games"). When the API refuses
 * the token (expired or revoked), the visitor goes to the login page and returns here afterwards.
 */
export async function apiGet<T>(path: string): Promise<T> {
  const url = await getApiUrl();
  const token = (await cookies()).get(SESSION_COOKIE)?.value;

  const response = await fetch(`${url}/api/${path}`, {
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(10_000),
  });

  if (response.status === 401) {
    redirect(loginUrl(safeNextPath((await headers()).get(PATH_HEADER)), true));
  }

  if (!response.ok) {
    throw new Error(`API: GET ${path} gave status ${response.status}`);
  }

  return response.json();
}
