import type { Metadata } from "next";
import { Page } from "@/components/page";
import { ConsoleForm } from "../console-form";

export const metadata: Metadata = { title: "Console toevoegen" };

export default function NewConsolePage() {
  return (
    <Page title="Console toevoegen">
      <ConsoleForm />
    </Page>
  );
}
