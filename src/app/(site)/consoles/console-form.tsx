import { Checkbox, Field, Form, Input } from "@/components/form";
import { saveConsole } from "@/lib/games/actions";
import { dateValue } from "@/lib/games/dates";
import type { Console } from "@/lib/games/types";

export function ConsoleForm({ item }: { item?: Console }) {
  const values = item?.attributes;

  return (
    <Form action={saveConsole.bind(null, item?.id ?? null)}>
      <Field label="Naam">
        <Input name="name" required maxLength={255} defaultValue={values?.name} />
      </Field>
      <div className="mb-4">
        <Checkbox name="isOwned" label="In bezit" defaultChecked={values?.isOwned ?? true} />
        <Checkbox name="isRetro" label="Retro" defaultChecked={values?.isRetro} />
      </div>
      <div className="gap-x-5 md:grid md:grid-cols-3">
        <Field label="Releasedatum (EU)">
          <Input name="euReleaseDate" type="date" defaultValue={dateValue(values?.euReleaseDate ?? null)} />
        </Field>
        <Field label="Gekocht op">
          <Input
            name="boughtAt"
            type="date"
            min="1970-01-02"
            max="2037-12-31"
            defaultValue={dateValue(values?.boughtAt ?? null)}
          />
        </Field>
        <Field label="Prijs (€)">
          <Input
            name="price"
            type="number"
            inputMode="decimal"
            min={0}
            max={9999.99}
            step={0.01}
            defaultValue={values?.price ?? ""}
          />
        </Field>
      </div>
      <Field label="PriceCharting-link">
        <Input
          name="priceUrl"
          type="url"
          maxLength={255}
          placeholder="https://www.pricecharting.com/…"
          defaultValue={values?.priceUrl ?? ""}
        />
      </Field>
    </Form>
  );
}
