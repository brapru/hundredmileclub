// January: a winter ski race. Everyone has their own goal and their own lane.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

/* Summary icons (48 x 48) */
const ICON_TRACKS = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="is" d="M10 44 C 12 30 30 30 28 18 C 27 11 20 9 22 3" />
    <path class="ws" d="M20 44 C 22 32 40 32 38 18 C 37 11 30 9 32 3" />
  </svg>`;

const ICON_HAT = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <circle class="w" cx="24" cy="8" r="5" />
    <path class="i" d="M9 34 C 9 20 15 12 24 12 C 33 12 39 20 39 34 Z" />
    <rect class="w" x="6" y="32" width="36" height="10" rx="5" />
    <path class="ws" d="M17 16 L15 30 M24 14 V30 M31 16 L33 30" stroke-width="2" opacity="0.7" />
  </svg>`;

const ICON_FLAG = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="w" d="M4 44 Q 24 30 44 44 Z" />
    <path class="ws" d="M18 38 V6" />
    <path class="i" d="M20 6 H40 L34 13.5 L40 21 H20 Z" />
  </svg>`;

export default {
  id: "winter",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "The Winter Trail · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · The Winter Trail",

  header: `
    <p class="kicker">Giddy Up Mile Club</p>
    <h1>The Winter Trail</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito:wght@400;600;700;800&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  // Falling snow. ︎ forces the plain text glyph so phones don't swap in a colour emoji.
  particles: { glyphs: ["❄︎", "❅︎", "❆︎", "•", "•"], count: 40 },

  peopleTitle: "The Skiers",
  backLabel: "Back to the trail",

  // The ski race between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_TRACKS, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_HAT, label: "Skiers", value: count },
    { icon: ICON_FLAG, label: "Goal", value: `${GOAL} miles each` }
  ]
};
