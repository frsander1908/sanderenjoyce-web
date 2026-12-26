/** The games and consoles as the API gives them (SAN-117). */

export type Console = {
  id: number;
  attributes: {
    name: string;
    euReleaseDate: string | null;
    boughtAt: string | null;
    price: number | null;
    priceUrl: string | null;
    isRetro: boolean;
    isOwned: boolean;
  };
};

/** For a game in a collection, the API gives the copy (isOwned ... consoles) of the collection. */
export type Game = {
  id: number;
  attributes: {
    title: string;
    description: string | null;
    status: string | null;
    isPrio: boolean;
    euReleaseDate: string | null;
    isOwned: boolean | null;
    boughtAt: string | null;
    startedAt: string | null;
    finishedAt: string | null;
    types: string[];
    era: string | null;
    form: string | null;
    preferredAddons: string[];
    score: number | null;
    interest: number | null;
    /** The page with the price on PriceCharting. */
    priceUrl: string | null;
    isInstalled: boolean | null;
    togetherWith: string[];
  };
  relationships: {
    collection: { data: { id: number } | null };
    consoles: { data: { id: number }[] };
    originalConsole: { data: { id: number } | null };
  };
  /** The collection of this game, or the games in this collection. */
  includes: ({ type: "game" } & Game)[];
};

export type Option = { value: string; label: string };

/** The choices for the select fields and checkboxes of the game form. */
export type GameOptions = Record<
  "statuses" | "types" | "eras" | "forms" | "addons" | "partners",
  Option[]
>;
