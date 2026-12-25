import { Suspense } from "react";
import { isApiUp } from "@/lib/api";

/** Temporary home page: shows that Next.js runs and reaches the API. */
export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Sander en Joyce</h1>
      <p className="mt-4">
        API:{" "}
        <Suspense fallback="controleren…">
          <ApiStatus />
        </Suspense>
      </p>
    </main>
  );
}

async function ApiStatus() {
  return (await isApiUp()) ? (
    <strong className="text-green-700">bereikbaar</strong>
  ) : (
    <strong className="text-red-700">niet bereikbaar</strong>
  );
}
