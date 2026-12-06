// March: St. Patrick's Day. Everyone has their own goal and their own band of the rainbow.

import { formatMiles } from "../../js/util.js";
import { mountScene, SHAMROCK } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

/* Summary icons (48 x 48) */
const ICON_SHAMROCK = `
  <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g class="l">${SHAMROCK}</g></svg>`;

const ICON_HAT = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="l" d="M13 34 L11 8 H37 L35 34 Z" />
    <rect class="k" x="12" y="24" width="24" height="7" />
    <rect x="20" y="22.5" width="8" height="10" rx="1.5" fill="none" stroke="#f2c14e" stroke-width="2.6" />
    <ellipse class="l" cx="24" cy="36" rx="21" ry="5" />
  </svg>`;

const ICON_POT = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <circle class="g" cx="17" cy="15" r="6" /><circle class="g" cx="30" cy="14" r="6" /><circle class="g" cx="24" cy="8" r="6" />
    <path class="w" d="M8 22 C 6 38 14 44 24 44 C 34 44 42 38 40 22 Z" />
    <rect class="w" x="5" y="18" width="38" height="6" rx="3" />
  </svg>`;

export default {
  id: "stpatricks",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "Luck of the Miles · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · Luck of the Miles",

  header: `
    <p class="kicker">Giddy Up Mile Club</p>
    <h1>Luck of the Miles</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Irish+Grover&family=Karla:wght@400;600;700&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  // Falling shamrocks (drawn, so they look the same on every phone) and a few gold flecks.
  particles: {
    glyphs: [
      `<svg viewBox="0 0 24 24" aria-hidden="true">${SHAMROCK}</svg>`,
      `<svg viewBox="0 0 24 24" aria-hidden="true">${SHAMROCK}</svg>`,
      `<span style="color:#f2c14e">•</span>`
    ],
    count: 28
  },

  peopleTitle: "The Lucky Ones",

  // The rainbow between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_SHAMROCK, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_HAT, label: "Lucky Runners", value: count },
    { icon: ICON_POT, label: "Goal", value: `${GOAL} miles each` }
  ]
};
