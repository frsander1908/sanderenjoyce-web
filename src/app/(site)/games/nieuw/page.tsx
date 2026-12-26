import type { Metadata } from "next";
import { Page } from "@/components/page";
import { GameForm } from "../game-form";

export const metadata: Metadata = { title: "Game toevoegen" };

export default function NewGamePage() {
  return (
    <Page title="Game toevoegen">
      <GameForm />
    </Page>
  );
}
