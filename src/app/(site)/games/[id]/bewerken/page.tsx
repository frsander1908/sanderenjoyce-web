import type { Metadata } from "next";
import { Page } from "@/components/page";
import { getGame } from "@/lib/games/data";
import { GameForm } from "../../game-form";

type Props = PageProps<"/games/[id]/bewerken">;

export const metadata: Metadata = { title: "Game bewerken" };

export default function EditGamePage({ params }: Props) {
  return (
    <Page title="Game bewerken">
      <EditGame params={params} />
    </Page>
  );
}

async function EditGame({ params }: Pick<Props, "params">) {
  return <GameForm item={await getGame((await params).id)} />;
}
