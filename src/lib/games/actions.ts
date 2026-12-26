"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiWrite } from "@/lib/api";

/** The message above the form when it is not saved. */
export type SaveState = { error: string } | null;

/** Adds a console, or changes it when there is an id. */
export async function saveConsole(
  id: number | null,
  _state: SaveState,
  form: FormData,
): Promise<SaveState> {
  const name = text(form, "name");

  if (!name) {
    return { error: "Vul een naam in." };
  }

  const error = await save("V1/consoles", id, {
    attributes: {
      name,
      euReleaseDate: text(form, "euReleaseDate"),
      boughtAt: text(form, "boughtAt"),
      price: number(form, "price"),
      priceUrl: text(form, "priceUrl"),
      isRetro: form.has("isRetro"),
      isOwned: form.has("isOwned"),
    },
  });

  if (error) {
    return { error };
  }

  revalidatePath("/", "layout");
  redirect("/consoles");
}

/** Adds a game, or changes it when there is an id. */
export async function saveGame(
  id: number | null,
  _state: SaveState,
  form: FormData,
): Promise<SaveState> {
  const title = text(form, "title");

  if (!title) {
    return { error: "Vul een titel in." };
  }

  const collection = number(form, "collection");
  const originalConsole = number(form, "originalConsole");

  // These belong to the collection, so a game in one doesn't have them.
  const copy =
    collection === null
      ? {
          isOwned: form.has("isOwned"),
          boughtAt: text(form, "boughtAt"),
          form: text(form, "form"),
          isInstalled: form.has("isInstalled"),
        }
      : {};
  const consoles =
    collection === null
      ? { consoles: { data: form.getAll("consoles").map((console) => ({ id: Number(console) })) } }
      : {};

  const error = await save("V1/games", id, {
    attributes: {
      title,
      description: text(form, "description"),
      status: text(form, "status"),
      isPrio: form.has("isPrio"),
      euReleaseDate: text(form, "euReleaseDate"),
      startedAt: text(form, "startedAt"),
      finishedAt: text(form, "finishedAt"),
      types: form.getAll("types"),
      era: text(form, "era"),
      preferredAddons: form.getAll("preferredAddons"),
      score: number(form, "score"),
      interest: number(form, "interest"),
      priceUrl: text(form, "priceUrl"),
      togetherWith: form.getAll("togetherWith"),
      ...copy,
    },
    relationships: {
      collection: { data: collection === null ? null : { id: collection } },
      originalConsole: { data: originalConsole === null ? null : { id: originalConsole } },
      ...consoles,
    },
  });

  if (error) {
    return { error };
  }

  revalidatePath("/", "layout");
  redirect(id === null ? "/games" : `/games/${Number(id)}`);
}

export async function deleteConsole(id: number): Promise<SaveState> {
  return remove("/consoles", id);
}

export async function deleteGame(id: number): Promise<SaveState> {
  return remove("/games", id);
}

async function remove(path: "/consoles" | "/games", id: number): Promise<SaveState> {
  const error = await apiWrite("DELETE", `V1${path}/${Number(id)}`);

  if (error) {
    return { error };
  }

  revalidatePath("/", "layout");
  redirect(path);
}

function save(path: string, id: number | null, data: object): Promise<string | null> {
  return id === null ? apiWrite("POST", path, data) : apiWrite("PATCH", `${path}/${Number(id)}`, data);
}

function text(form: FormData, name: string): string | null {
  return String(form.get(name) ?? "").trim() || null;
}

function number(form: FormData, name: string): number | null {
  const value = text(form, name);

  return value === null ? null : Number(value.replace(",", "."));
}
