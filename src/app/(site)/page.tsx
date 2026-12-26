import { Suspense } from "react";
import { apiGet } from "@/lib/api";

/** Temporary home page: shows that the login works by getting data from the API. */
export default function Home() {
  return (
    <p>
      Je bent ingelogd. Aantal games:{" "}
      <Suspense fallback="…">
        <GameCount />
      </Suspense>
    </p>
  );
}

async function GameCount() {
  const games = await apiGet<{ meta: { total: number } }>("V1/games");

  return games.meta.total;
}
