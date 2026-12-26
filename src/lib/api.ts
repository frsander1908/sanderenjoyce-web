import "server-only";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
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
  const response = await apiFetch(path);

  if (response.status === 401) {
    redirect(loginUrl(safeNextPath((await headers()).get(PATH_HEADER)), true));
  }

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error(`API: GET ${path} gave status ${response.status}`);
  }

  return response.json();
}

/**
 * Saves or deletes something in the API. Gives null when that worked, otherwise the message for the
 * form: the visitor stays on the page (also when logged out), so nothing that was filled in is lost.
 */
export async function apiWrite(
  method: "POST" | "PATCH" | "DELETE",
  path: string,
  data?: object,
): Promise<string | null> {
  try {
    const response = await apiFetch(path, { method, body: data && JSON.stringify({ data }) });

    if (response.ok) {
      return null;
    }

    switch (response.status) {
      case 401:
        return "Je bent uitgelogd. Log in een ander tabblad opnieuw in en probeer het dan nog een keer.";
      case 403:
        return "Alleen beheerders kunnen dit wijzigen.";
      case 404:
        return "Dit bestaat niet meer.";
      case 409:
        return "Verwijderen kan niet: er horen nog games bij.";
      case 422: {
        const { errors } = (await response.json()) as { errors: { message: string }[] };

        return `Niet opgeslagen: ${errors.map((error) => error.message).join(" ")}`;
      }
    }

    console.error(`API: ${method} ${path} gave status ${response.status}`);
  } catch (error) {
    console.error(`API: ${method} ${path} failed`, error);
  }

  return method === "DELETE"
    ? "Verwijderen lukt nu niet, probeer het later opnieuw."
    : "Opslaan lukt nu niet, probeer het later opnieuw.";
}

async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  const url = await getApiUrl();
  const token = (await cookies()).get(SESSION_COOKIE)?.value ?? "";

  return fetch(`${url}/api/${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    signal: AbortSignal.timeout(10_000),
  });
}
