import type { Metadata } from "next";
import { DeleteButton } from "@/components/form";
import { Page } from "@/components/page";
import { deleteConsole } from "@/lib/games/actions";
import { getConsole } from "@/lib/games/data";
import { ConsoleForm } from "../../console-form";

type Props = PageProps<"/consoles/[id]/bewerken">;

export const metadata: Metadata = { title: "Console bewerken" };

export default function EditConsolePage({ params }: Props) {
  return (
    <Page title="Console bewerken">
      <EditConsole params={params} />
    </Page>
  );
}

async function EditConsole({ params }: Pick<Props, "params">) {
  const item = await getConsole((await params).id);

  return (
    <>
      <ConsoleForm item={item} />
      <DeleteButton name={item.attributes.name} action={deleteConsole.bind(null, item.id)} />
    </>
  );
}
