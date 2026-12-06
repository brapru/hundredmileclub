// February: Valentine's. Everyone has their own goal and their own heart balloon.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

const HEART = "M24 44 C 6 30 2 20 2 13 C 2 6 8 2 13.5 2 C 18 2 22 4.5 24 8.5 C 26 4.5 30 2 34.5 2 C 40 2 46 6 46 13 C 46 20 42 30 24 44 Z";

/* Summary icons (48 x 48) */
const ICON_PULSE = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="p" d="${HEART}" />
    <path class="ws" d="M4 24 H16 L20 15 L26 32 L30 24 H44" stroke="#a3204a" />
  </svg>`;

const ICON_PAIR = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="p" d="${HEART}" transform="translate(2 1) scale(0.66)" />
    <path class="w" d="${HEART}" transform="translate(16 14) scale(0.66)" />
  </svg>`;

const ICON_BALLOON = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="w" d="${HEART}" transform="translate(7 0) scale(0.7)" />
    <path class="ps" d="M24 31 q-5 5 0 8 t0 8" />
  </svg>`;

export default {
  id: "valentines",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "Miles from the Heart · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · Miles from the Heart",

  header: `
    <p class="kicker">Giddy Up Mile Club</p>
    <h1>Miles from the Heart</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Quicksand:wght@400;600;700&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  // Small hearts drifting upward. ︎ forces the plain text glyph, not a colour emoji.
  particles: { glyphs: ["♥︎", "♥︎", "♡︎"], count: 30 },

  peopleTitle: "Every Heart Counts",

  // The balloon sky between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_PULSE, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_PAIR, label: "Hearts", value: count },
    { icon: ICON_BALLOON, label: "Goal", value: `${GOAL} miles each` }
  ]
};
