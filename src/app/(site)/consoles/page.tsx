import type { Metadata } from "next";
import { ExternalLink, Page, TextLink } from "@/components/page";
import { getConsoles } from "@/lib/games/data";

export const metadata: Metadata = { title: "Consoles" };

export default function ConsolesPage() {
  return (
    <Page title="Consoles">
      <ConsoleList />
    </Page>
  );
}

async function ConsoleList() {
  const consoles = await getConsoles();

  return (
    <>
      <p className="mb-4">
        <TextLink href="/consoles/nieuw">Console toevoegen</TextLink>
      </p>
      {consoles.length === 0 && <p>Nog geen consoles.</p>}
      <ul>
        {consoles.map(({ id, attributes: { name, isOwned, isRetro, priceUrl } }) => (
          <li key={id} className="border-t border-[#ddd] py-2">
            <TextLink href={`/consoles/${id}/bewerken`}>{name}</TextLink>
            <div className="text-[#777]">
              {[isOwned ? "In bezit" : "Niet in bezit", isRetro && "Retro"].filter(Boolean).join(" · ")}
              {priceUrl && (
                <>
                  {" · "}
                  <ExternalLink href={priceUrl}>Bekijk prijs</ExternalLink>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
