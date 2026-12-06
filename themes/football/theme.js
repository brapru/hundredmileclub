// September: football season. Everyone has their own goal and their own ball
// carrier driving for the end zone.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

/* Summary icons (48 x 48) */
const ICON_BALL = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <g transform="rotate(-35 24 24)">
      <path class="b" d="M2 24 Q 24 2 46 24 Q 24 46 2 24 Z" />
      <path class="ws" d="M15 24 H33 M19 20.4 V27.6 M24 20 V28 M29 20.4 V27.6" />
      <path class="ws" d="M9.4 17.6 Q 12.4 24 9.4 30.4 M38.6 17.6 Q 35.6 24 38.6 30.4" />
    </g>
  </svg>`;

const ICON_HELMET = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="w" d="M6 28 Q 4 8 24 7 Q 41 7 43 24 L33 25 Q 30 25 30 28 V38 H14 Q 6 38 6 28 Z" />
    <path class="b" d="M10 15 Q 22 6 38 13 L36.6 15.6 Q 22 9.6 11.6 17.4 Z" />
    <circle class="g" cx="17" cy="28" r="2.6" />
    <path d="M31 27 H44 V36 H32 M44 31.6 H33" fill="none" stroke="#c9d2da" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
  </svg>`;

const ICON_POST = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="ys" d="M24 45 V28 M9 28 H39 M9 28 V5 M39 28 V5" />
    <g transform="translate(24 14) rotate(-30) scale(0.34)">
      <path class="b" d="M-22 0 Q 0 -22 22 0 Q 0 22 -22 0 Z" />
      <path d="M-9 0 H9" stroke="#fff" stroke-width="5" stroke-linecap="round" />
    </g>
  </svg>`;

export default {
  id: "football",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "Gridiron Miles · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · Gridiron Miles",

  header: `
    <p class="kicker">Giddy Up Mile Club · Kickoff</p>
    <h1>Gridiron Miles</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club · Kickoff</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Graduate&family=Nunito:wght@400;600;700;800;900&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  peopleTitle: "The Roster",
  backLabel: "Back to the field",

  // The football field between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_BALL, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_HELMET, label: "On the Roster", value: count },
    { icon: ICON_POST, label: "Goal", value: `${GOAL} miles each` }
  ]
};
