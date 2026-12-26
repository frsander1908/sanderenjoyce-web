import type { Metadata } from "next";
import { Page, TextLink } from "@/components/page";
import { getConsoles, getGames } from "@/lib/games/data";
import { label } from "@/lib/games/labels";

export const metadata: Metadata = { title: "Games" };

/** Only the way to the forms for now; filters and a detail page follow (SAN-118). */
export default function GamesPage() {
  return (
    <Page title="Games">
      <GameList />
    </Page>
  );
}

async function GameList() {
  const [games, consoles] = await Promise.all([getGames(), getConsoles()]);
  const consoleNames = new Map(consoles.map(({ id, attributes }) => [id, attributes.name]));
  const titles = new Map(games.map(({ id, attributes }) => [id, attributes.title]));

  return (
    <>
      <p className="mb-4">
        <TextLink href="/games/nieuw">Game toevoegen</TextLink>
      </p>
      {games.length === 0 && <p>Nog geen games.</p>}
      <ul>
        {games.map(({ id, attributes: { title, status }, relationships }) => {
          const collection = relationships.collection.data;
          const details = [
            status && label(status),
            ...relationships.consoles.data.map((item) => consoleNames.get(item.id)),
            collection && `in ${titles.get(collection.id)}`,
          ].filter(Boolean);

          return (
            <li key={id} className="border-t border-[#ddd] py-2">
              <TextLink href={`/games/${id}/bewerken`}>{title}</TextLink>
              <div className="text-[#777]">{details.join(" · ")}</div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
