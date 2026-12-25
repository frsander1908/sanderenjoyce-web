import "server-only";
import { connection } from "next/server";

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

/** Whether the API answers on its health check. */
export async function isApiUp(): Promise<boolean> {
  const url = await getApiUrl();

  try {
    const response = await fetch(`${url}/up`, {
      signal: AbortSignal.timeout(5000),
    });

    return response.ok;
  } catch {
    return false;
  }
}
