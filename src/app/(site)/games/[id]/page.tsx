import type { Metadata } from "next";
import { ExternalLink, Heading, Page, TextLink } from "@/components/page";
import { getConsoles, getGame } from "@/lib/games/data";
import { dateText } from "@/lib/games/dates";
import { label } from "@/lib/games/labels";

type Props = PageProps<"/games/[id]">;

export const metadata: Metadata = { title: "Game" };

export default function GamePage({ params }: Props) {
  return (
    <Page>
      <GameDetail params={params} />
    </Page>
  );
}

async function GameDetail({ params }: Pick<Props, "params">) {
  const [game, consoles] = await Promise.all([getGame((await params).id), getConsoles()]);
  const { attributes: values, relationships: links } = game;
  const consoleNames = new Map(consoles.map(({ id, attributes }) => [id, attributes.name]));
  const collection = links.collection.data ? game.includes[0] : undefined;
  const gamesInside = collection ? [] : game.includes;
  const list = (items: string[]) => items.map(label).join(", ");

  // Only what is filled in is shown.
  const rows: [string, React.ReactNode][] = [
    [
      "Verzameling",
      collection && <TextLink href={`/games/${collection.id}`}>{collection.attributes.title}</TextLink>,
    ],
    ["Status", values.status && label(values.status)],
    ["Prio", values.isPrio && "Ja"],
    ["Score", values.score !== null && `${values.score}%`],
    ["Interesse", values.interest !== null && `${values.interest} van 10`],
    ["Consoles", links.consoles.data.map(({ id }) => consoleNames.get(id)).join(", ")],
    ["In bezit", values.isOwned ? "Ja" : "Nee"],
    ["Geïnstalleerd", values.isInstalled && "Ja"],
    ["Vorm", values.form && label(values.form)],
    ["Gekocht op", values.boughtAt && dateText(values.boughtAt)],
    ["Begonnen op", values.startedAt && dateText(values.startedAt)],
    ["Uitgespeeld op", values.finishedAt && dateText(values.finishedAt)],
    ["Prijs", values.priceUrl && <ExternalLink href={values.priceUrl}>Bekijk prijs</ExternalLink>],
    ["Soort", list(values.types)],
    ["Tijdperk", values.era && label(values.era)],
    [
      "Oorspronkelijke console",
      links.originalConsole.data && consoleNames.get(links.originalConsole.data.id),
    ],
    ["Releasedatum (EU)", values.euReleaseDate && dateText(values.euReleaseDate)],
    ["Speel ik het liefst op", list(values.preferredAddons)],
    ["Samen met", list(values.togetherWith)],
  ];

  return (
    <>
      <Heading>{values.title}</Heading>
      <dl className="mb-4">
        {rows
          .filter(([, value]) => value)
          .map(([name, value]) => (
            <div key={name} className="flex gap-3 border-t border-[#ddd] py-2">
              <dt className="w-40 shrink-0 font-bold">{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
      </dl>
      {values.description && <p className="mb-4 whitespace-pre-line">{values.description}</p>}
      {gamesInside.length > 0 && (
        <>
          <h2 className="mb-1 font-bold">Games in deze verzameling</h2>
          <ul className="mb-4">
            {gamesInside.map(({ id, attributes: { title, status } }) => (
              <li key={id} className="border-t border-[#ddd] py-2">
                <TextLink href={`/games/${id}`}>{title}</TextLink>
                {status && <span className="text-[#777]"> · {label(status)}</span>}
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="flex gap-5">
        <TextLink href={`/games/${game.id}/bewerken`}>Bewerken</TextLink>
        <TextLink href="/games">Alle games</TextLink>
      </p>
    </>
  );
}
