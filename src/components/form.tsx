"use client";

import { useRouter } from "next/navigation";
import { startTransition, useActionState } from "react";
import type { SaveState } from "@/lib/games/actions";
import type { Option } from "@/lib/games/types";

/** 16px on mobile: with smaller text an iPhone zooms in when you tap a field. */
const inputClass =
  "block w-full rounded-[4px] border border-[#ccc] bg-white px-3 py-1.5 text-base text-[#555] " +
  "focus:border-[#66afe9] focus:outline-none md:text-[14px]/[20px]";

type FormProps = {
  action: (state: SaveState, form: FormData) => Promise<SaveState>;
  children: React.ReactNode;
};

/** A form that saves with a server action and shows the message when that fails. */
export function Form(props: FormProps) {
  // Next.js keeps pages you left in memory; opening the form again must give a fresh one.
  return <FormContent key={useRouter().bfcacheId} {...props} />;
}

function FormContent({ action, children }: FormProps) {
  const [state, save, pending] = useActionState(action, null);

  return (
    <form
      // Not action={save}: React then empties the form, also when it is not saved.
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        startTransition(() => save(form));
      }}
    >
      {children}
      {state && !pending && (
        <p role="alert" className="mb-4 text-[red]">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="cursor-pointer rounded-[4px] border border-petrol-dark bg-petrol px-4 py-2 text-white hover:bg-petrol-dark disabled:opacity-65"
      >
        {pending ? "Opslaan…" : "Opslaan"}
      </button>
    </form>
  );
}

/** Asks first, then deletes with a server action. */
export function DeleteButton({ name, action }: { name: string; action: () => Promise<SaveState> }) {
  const [state, remove, pending] = useActionState(action, null);

  return (
    <div className="mt-6 border-t border-[#ddd] pt-4">
      {state && !pending && (
        <p role="alert" className="mb-2 text-[red]">
          {state.error}
        </p>
      )}
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (confirm(`"${name}" verwijderen? Dit kun je niet ongedaan maken.`)) {
            startTransition(remove);
          }
        }}
        className="cursor-pointer text-[red] hover:underline disabled:opacity-65"
      >
        {pending ? "Verwijderen…" : "Verwijderen"}
      </button>
    </div>
  );
}

/** A label above a field. */
export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="mb-4 block">
      <span className="mb-1 block font-bold">{label}</span>
      {children}
    </label>
  );
}

export function Input(props: React.ComponentProps<"input">) {
  return <input {...props} className={`${inputClass} h-10 md:h-[34px]`} />;
}

export function Textarea(props: React.ComponentProps<"textarea">) {
  return <textarea {...props} className={inputClass} />;
}

/** A select field that can also be left empty. */
export function Select({
  options,
  empty = "-",
  ...props
}: React.ComponentProps<"select"> & { options: Option[]; empty?: string }) {
  return (
    <select {...props} className={`${inputClass} h-10 md:h-[34px]`}>
      <option value="">{empty}</option>
      {options.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}

export function Checkbox({ label, ...props }: React.ComponentProps<"input"> & { label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 py-1">
      <input {...props} type="checkbox" className="size-4" />
      {label}
    </label>
  );
}

/** Several choices from a list, all with the same name. */
export function CheckboxGroup(props: {
  label: string;
  name: string;
  options: Option[];
  selected: string[];
}) {
  return (
    <fieldset className="mb-4">
      <legend className="mb-1 font-bold">{props.label}</legend>
      <div className="flex flex-wrap gap-x-5">
        {props.options.map(({ value, label }) => (
          <Checkbox
            key={value}
            name={props.name}
            value={value}
            label={label}
            defaultChecked={props.selected.includes(value)}
          />
        ))}
      </div>
    </fieldset>
  );
}
