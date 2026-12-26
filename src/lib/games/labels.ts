/** Dutch names for the values of the API's game enums. A value without a name is shown as it is. */
const labels: Record<string, string> = {
  playing: "Bezig",
  buy: "Kopen",
  on_hold: "On hold",
  finished: "Uitgespeeld",
  dropped: "Gestopt",
  backlog: "Backlog",

  multiplayer: "Multiplayer",
  metroidvania: "Metroidvania",
  openworld: "Open world",

  retro: "Retro",
  neo_retro: "Neo-retro",
  current: "Huidig",

  loose: "Los",
  cib: "Compleet in doos",
  digital: "Digitaal",
  psplus: "PS Plus",
  gamepass: "Game Pass",
  switchonline: "Switch Online",
  mini: "Mini-console",

  oled_tv: "OLED-tv",
  crt: "CRT",
  arcade_stick: "Arcade stick",
  handheld: "Handheld",

  // Also a form: Sem's copy
  sem: "Sem",
  mila: "Mila",
  joyce: "Joyce",
};

export function label(value: string): string {
  return labels[value] ?? value;
}
