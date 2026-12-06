// The list of themes, and which month uses which.
//
// To add a month: create themes/<name>/theme.js (copy an existing one), add it to
// THEMES, then point its month number at it in BY_MONTH. Preview it any time with
// ?theme=<name> on the end of the address.

export const THEMES = {
  default: () => import("./default/theme.js"),
  christmas: () => import("./christmas/theme.js"),
  winter: () => import("./winter/theme.js"),
  valentines: () => import("./valentines/theme.js"),
  stpatricks: () => import("./stpatricks/theme.js"),
  showers: () => import("./showers/theme.js"),
  derby: () => import("./derby/theme.js"),
  corolla: () => import("./corolla/theme.js"),
  fourth: () => import("./fourth/theme.js"),
  lake: () => import("./lake/theme.js"),
  football: () => import("./football/theme.js"),
  halloween: () => import("./halloween/theme.js"),
  turkeytrot: () => import("./turkeytrot/theme.js")
};

// Month number -> theme name. Months not listed use "default".
const BY_MONTH = {
  1: "winter",
  2: "valentines",
  3: "stpatricks",
  4: "showers",
  5: "derby",
  6: "corolla",
  7: "fourth",
  8: "lake",
  9: "football",
  10: "halloween",
  11: "turkeytrot",
  12: "christmas"
};

// monthKey looks like "2026-12"
export function themeNameForMonth(monthKey) {
  return BY_MONTH[Number(monthKey.slice(5))] || "default";
}
