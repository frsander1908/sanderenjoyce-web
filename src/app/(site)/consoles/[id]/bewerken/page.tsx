import type { Metadata } from "next";
import { Page } from "@/components/page";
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
  return <ConsoleForm item={await getConsole((await params).id)} />;
}
