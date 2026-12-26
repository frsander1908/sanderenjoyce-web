"use client";

import { useState } from "react";
import {
  Checkbox,
  CheckboxGroup,
  Field,
  Form,
  Input,
  Select,
  Textarea,
} from "@/components/form";
import { saveGame } from "@/lib/games/actions";
import { dateValue } from "@/lib/games/dates";
import type { Game, GameOptions, Option } from "@/lib/games/types";

type Props = {
  item?: Game;
  options: GameOptions;
  consoles: Option[];
  collections: Option[];
};

export function GameFields(props: Props) {
  return (
    <Form action={saveGame.bind(null, props.item?.id ?? null)}>
      <Fields {...props} />
    </Form>
  );
}

function Fields({ item, options, consoles, collections }: Props) {
  const values = item?.attributes;
  const links = item?.relationships;
  const gamesInside = links?.collection.data ? [] : (item?.includes ?? []);
  const [collection, setCollection] = useState(String(links?.collection.data?.id ?? ""));

  const date = (label: string, name: "boughtAt" | "startedAt" | "finishedAt") => (
    <Field label={label}>
      {/* The API can't store a time outside these years. */}
      <Input
        name={name}
        type="date"
        min="1970-01-02"
        max="2037-12-31"
        defaultValue={dateValue(values?.[name] ?? null)}
      />
    </Field>
  );

  return (
    <>
      <Field label="Titel">
        <Input name="title" required maxLength={255} defaultValue={values?.title} />
      </Field>

      {gamesInside.length > 0 ? (
        <p className="mb-4">
          <b>Verzameling met:</b> {gamesInside.map((game) => game.attributes.title).join(", ")}
        </p>
      ) : (
        <Field label="Onderdeel van verzameling">
          <Select
            name="collection"
            options={collections}
            value={collection}
            onChange={(event) => setCollection(event.target.value)}
          />
        </Field>
      )}

      <div className="gap-x-5 md:grid md:grid-cols-2">
        <Field label="Status">
          <Select name="status" options={options.statuses} defaultValue={values?.status ?? ""} />
        </Field>
        <Field label="Tijdperk">
          <Select name="era" options={options.eras} defaultValue={values?.era ?? ""} />
        </Field>
      </div>
      <div className="mb-4">
        <Checkbox name="isPrio" label="Prio" defaultChecked={values?.isPrio} />
      </div>

      {collection ? (
        <p className="mb-4 text-[#777]">
          Consoles, vorm, in bezit, geïnstalleerd en aankoopdatum staan bij de verzameling.
        </p>
      ) : (
        <>
          <CheckboxGroup
            label="Consoles"
            name="consoles"
            options={consoles}
            selected={links?.consoles.data.map(({ id }) => String(id)) ?? []}
          />
          <div className="mb-4">
            <Checkbox name="isOwned" label="In bezit" defaultChecked={values?.isOwned ?? false} />
            <Checkbox
              name="isInstalled"
              label="Geïnstalleerd"
              defaultChecked={values?.isInstalled ?? false}
            />
          </div>
          <div className="gap-x-5 md:grid md:grid-cols-2">
            <Field label="Vorm">
              <Select name="form" options={options.forms} defaultValue={values?.form ?? ""} />
            </Field>
            {date("Gekocht op", "boughtAt")}
          </div>
        </>
      )}

      <div className="gap-x-5 md:grid md:grid-cols-2">
        <Field label="Oorspronkelijke console">
          <Select
            name="originalConsole"
            options={consoles}
            defaultValue={links?.originalConsole.data?.id ?? ""}
          />
        </Field>
        <Field label="Releasedatum (EU)">
          <Input name="euReleaseDate" type="date" defaultValue={dateValue(values?.euReleaseDate ?? null)} />
        </Field>
        {date("Begonnen op", "startedAt")}
        {date("Uitgespeeld op", "finishedAt")}
        <Field label="Score (0-100)">
          <Input
            name="score"
            type="number"
            inputMode="numeric"
            min={0}
            max={100}
            defaultValue={values?.score ?? ""}
          />
        </Field>
        <Field label="Interesse (1-10)">
          <Input
            name="interest"
            type="number"
            inputMode="numeric"
            min={1}
            max={10}
            defaultValue={values?.interest ?? ""}
          />
        </Field>
      </div>

      <CheckboxGroup label="Soort" name="types" options={options.types} selected={values?.types ?? []} />
      <CheckboxGroup
        label="Speel ik het liefst op"
        name="preferredAddons"
        options={options.addons}
        selected={values?.preferredAddons ?? []}
      />
      <CheckboxGroup
        label="Samen met"
        name="togetherWith"
        options={options.partners}
        selected={values?.togetherWith ?? []}
      />

      <Field label="PriceCharting-link">
        <Input
          name="priceUrl"
          type="url"
          maxLength={255}
          placeholder="https://www.pricecharting.com/…"
          defaultValue={values?.priceUrl ?? ""}
        />
      </Field>

      <Field label="Omschrijving">
        <Textarea name="description" rows={4} maxLength={16000} defaultValue={values?.description ?? ""} />
      </Field>
    </>
  );
}
