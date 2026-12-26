import type { Metadata } from "next";
import { DeleteButton } from "@/components/form";
import { Page } from "@/components/page";
import { deleteGame } from "@/lib/games/actions";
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
  const item = await getGame((await params).id);

  return (
    <>
      <GameForm item={item} />
      <DeleteButton name={item.attributes.title} action={deleteGame.bind(null, item.id)} />
    </>
  );
}
