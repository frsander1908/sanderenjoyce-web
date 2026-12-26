import type { Metadata } from "next";
import { Page, TextLink } from "@/components/page";
import { findGames, getConsoles, getGameOptions } from "@/lib/games/data";
import { filtersFromUrl } from "@/lib/games/filters";
import { label } from "@/lib/games/labels";
import { GameFilterForm } from "./game-filter-form";

type Props = PageProps<"/games">;

export const metadata: Metadata = { title: "Games" };

export default function GamesPage({ searchParams }: Props) {
  return (
    <Page title="Games">
      <GameList searchParams={searchParams} />
    </Page>
  );
}

async function GameList({ searchParams }: Pick<Props, "searchParams">) {
  const filters = filtersFromUrl(await searchParams);
  const [games, consoles, options] = await Promise.all([
    findGames(filters),
    getConsoles(),
    getGameOptions(),
  ]);
  const consoleNames = new Map(consoles.map(({ id, attributes }) => [id, attributes.name]));

  return (
    <>
      <p className="mb-4">
        <TextLink href="/games/nieuw">Game toevoegen</TextLink>
      </p>
      <GameFilterForm
        // A fresh form for every set of filters, so it always shows those of the URL.
        key={JSON.stringify(filters)}
        filters={filters}
        options={options}
        consoles={consoles.map(({ id, attributes }) => ({ value: String(id), label: attributes.name }))}
      />
      <p className="mb-2 text-[#777]">{games.length === 1 ? "1 game" : `${games.length} games`}</p>
      <ul>
        {games.map(({ id, attributes: { title, status, score, isPrio }, relationships, includes }) => {
          const details = [
            isPrio && "Prio",
            status && label(status),
            score !== null && `${score}%`,
            ...relationships.consoles.data.map((item) => consoleNames.get(item.id)),
            relationships.collection.data && `in ${includes[0]?.attributes.title}`,
          ].filter(Boolean);

          return (
            <li key={id} className="border-t border-[#ddd] py-2">
              <TextLink href={`/games/${id}`}>{title}</TextLink>
              <div className="text-[#777]">{details.join(" · ")}</div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
