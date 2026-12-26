"use client";

import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Checkbox, Field, Input, Select } from "@/components/form";
import { TextLink } from "@/components/page";
import { type GameFilters, SORTS } from "@/lib/games/filters";
import type { GameOptions, Option } from "@/lib/games/types";

type Props = { filters: GameFilters; options: GameOptions; consoles: Option[] };

const OWNED = [
  { value: "1", label: "In bezit" },
  { value: "0", label: "Niet in bezit" },
];

/** The filters under "Meer filters". */
const MORE = ["types", "era", "form", "togetherWith", "isOwned", "isPrio"] as const;

/** Keeps the filters in the URL, so back and a bookmark work. A choice is applied right away. */
export function GameFilterForm({ filters, options, consoles }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const usesMore = MORE.some((name) => filters[name]);

  const select = (label: string, name: keyof GameFilters, choices: Option[], empty = "Alles") => (
    <Field label={label}>
      <Select
        name={name}
        options={choices}
        empty={empty}
        defaultValue={filters[name] ?? ""}
        onChange={(event) => event.target.form?.requestSubmit()}
      />
    </Field>
  );

  return (
    <form
      role="search"
      aria-busy={pending}
      className={pending ? "opacity-65" : undefined}
      onSubmit={(event) => {
        event.preventDefault();
        const query = new URLSearchParams();

        for (const [name, value] of new FormData(event.currentTarget)) {
          if (String(value).trim()) {
            query.set(name, String(value).trim());
          }
        }

        startTransition(() => router.push((query.size ? `/games?${query}` : "/games") as Route));
      }}
    >
      <Field label="Zoeken">
        <Input name="title" type="search" enterKeyHint="search" placeholder="Titel" defaultValue={filters.title} />
      </Field>
      <div className="grid grid-cols-2 gap-x-5 md:grid-cols-3">
        {select("Status", "status", options.statuses)}
        {select("Console", "consoles", consoles)}
        {select("Sorteren", "sort", SORTS, "Titel")}
      </div>
      <details className="mb-4" open={usesMore}>
        <summary className="mb-2 cursor-pointer">Meer filters</summary>
        <div className="grid grid-cols-2 gap-x-5 md:grid-cols-3">
          {select("Soort", "types", options.types)}
          {select("Tijdperk", "era", options.eras)}
          {select("Vorm", "form", options.forms)}
          {select("Samen met", "togetherWith", options.partners)}
          {select("Bezit", "isOwned", OWNED)}
        </div>
        <Checkbox
          name="isPrio"
          value="1"
          label="Alleen prio"
          defaultChecked={filters.isPrio === "1"}
          onChange={(event) => event.target.form?.requestSubmit()}
        />
      </details>
      {Object.keys(filters).length > 0 && (
        <p className="mb-4">
          <TextLink href="/games">Filters wissen</TextLink>
        </p>
      )}
    </form>
  );
}
