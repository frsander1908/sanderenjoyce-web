/** A date for a date field. The API gives times in UTC; the site shows the day it was here. */
export function dateValue(value: string | null): string {
  if (!value || value.length === 10) {
    return value ?? "";
  }

  // The Swedish notation is the one a date field needs: 2026-12-26
  return new Date(value).toLocaleDateString("sv-SE", { timeZone: "Europe/Amsterdam" });
}
