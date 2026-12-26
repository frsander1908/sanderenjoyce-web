import "server-only";
import { notFound } from "next/navigation";
import { apiGet } from "@/lib/api";
import { label } from "./labels";
import type { Console, Game, GameOptions } from "./types";

type Item<T> = { data: T };

export async function getConsoles(): Promise<Console[]> {
  return (await apiGet<Item<Console[]>>("V1/consoles?perPage=all&sort=name")).data;
}

export async function getConsole(id: string): Promise<Console> {
  return (await apiGet<Item<Console>>(`V1/consoles/${idFromUrl(id)}`)).data;
}

export async function getGames(): Promise<Game[]> {
  return (await apiGet<Item<Game[]>>("V1/games?perPage=all&sort=title")).data;
}

/** A game, with the games in it when it is a collection. */
export async function getGame(id: string): Promise<Game> {
  return (await apiGet<Item<Game>>(`V1/games/${idFromUrl(id)}?include=games`)).data;
}

/** The API's own lists, so a new value there needs no change here. */
export async function getGameOptions(): Promise<GameOptions> {
  const [statuses, types, eras, forms, addons, partners] = await Promise.all(
    ["statuses", "types", "eras", "forms", "addons", "partners"].map(async (list) => {
      const values = await apiGet<Record<string, string>>(`V1/games/${list}`);

      return Object.values(values).map((value) => ({ value, label: label(value) }));
    }),
  );

  return { statuses, types, eras, forms, addons, partners };
}

/** Only a number: anything else in the URL would end up in the address of the API call. */
function idFromUrl(id: string): string {
  return /^\d+$/.test(id) ? id : notFound();
}
