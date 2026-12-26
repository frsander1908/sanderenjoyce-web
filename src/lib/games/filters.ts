/** The filters of the games list. The names are those of the API and of the page's own URL. */
const NAMES = [
  "title",
  "status",
  "consoles",
  "types",
  "era",
  "form",
  "togetherWith",
  "isOwned",
  "isPrio",
  "sort",
] as const;

export type GameFilters = Partial<Record<(typeof NAMES)[number], string>>;

/** Highest or latest first; without a choice the list is sorted by title. */
export const SORTS = [
  { value: "-score", label: "Score" },
  { value: "-interest", label: "Interesse" },
  { value: "-isPrio", label: "Prio" },
  { value: "-statusChangedAt", label: "Status gewijzigd" },
  { value: "-boughtAt", label: "Gekocht op" },
  { value: "-finishedAt", label: "Uitgespeeld op" },
  { value: "-euReleaseDate", label: "Releasedatum" },
];

/** Takes the filters that are filled in from the URL. */
export function filtersFromUrl(params: Record<string, string | string[] | undefined>): GameFilters {
  const filters: GameFilters = {};

  for (const name of NAMES) {
    const value = params[name];

    if (typeof value === "string" && value.trim()) {
      filters[name] = value.trim();
    }
  }

  return filters;
}
