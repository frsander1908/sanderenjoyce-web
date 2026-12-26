import { getConsoles, getGameOptions, getGames } from "@/lib/games/data";
import type { Game } from "@/lib/games/types";
import { GameFields } from "./game-fields";

/** Gets the choices for the form. */
export async function GameForm({ item }: { item?: Game }) {
  const [options, consoles, games] = await Promise.all([getGameOptions(), getConsoles(), getGames()]);

  return (
    <GameFields
      item={item}
      options={options}
      consoles={consoles.map(({ id, attributes }) => ({ value: String(id), label: attributes.name }))}
      // Collections are one level deep: a game that is in one can't be one itself.
      collections={games
        .filter(({ id, relationships }) => id !== item?.id && !relationships.collection.data)
        .map(({ id, attributes }) => ({ value: String(id), label: attributes.title }))}
    />
  );
}
