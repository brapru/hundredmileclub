// May: the Kentucky Derby. Everyone has their own goal and their own horse in the race.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

/* Summary icons (48 x 48) */
const ICON_HORSESHOE = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="g" d="M10 44 H19 V40 C 13 34 11 28 11 22 a13 13 0 0 1 26 0 C 37 28 35 34 29 40 V44 H38 V41 C 43 35 46 29 46 22 a22 22 0 0 0 -44 0 C 2 29 5 35 10 41 Z" />
    <g fill="#fff">
      <circle cx="7.5" cy="27" r="1.6" /><circle cx="9" cy="15" r="1.6" /><circle cx="18" cy="6.5" r="1.6" />
      <circle cx="30" cy="6.5" r="1.6" /><circle cx="39" cy="15" r="1.6" /><circle cx="40.5" cy="27" r="1.6" />
    </g>
  </svg>`;

const ICON_CAP = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="r" d="M6 32 a18 18 0 0 1 36 0 Z" />
    <path d="M24 14 V32 M12.5 19 Q 18 24 18 32 M35.5 19 Q 30 24 30 32" fill="none" stroke="#fff" stroke-width="2.6" />
    <path class="n" d="M4 32 H40 C 46 32 47 37 42 38 H4 Z" />
    <circle class="g" cx="24" cy="13" r="3.2" />
  </svg>`;

const ICON_ROSE = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M24 46 V28" fill="none" stroke="#2f7d4f" stroke-width="3.4" stroke-linecap="round" />
    <path class="t" d="M24 38 C 15 39 11 34 10 29 C 18 28 23 31 24 38 Z" />
    <circle class="r" cx="24" cy="17" r="14" />
    <path d="M24 17 m-8 1 a8 8 0 1 1 8 7 a5 5 0 1 1 -5 -6 a2.6 2.6 0 1 1 2.6 2.6" fill="none" stroke="#7d0a1e" stroke-width="2" stroke-linecap="round" />
  </svg>`;

const PETAL = (colour) => `
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 1 C 17 5 18 13 10 19 C 2 13 3 5 10 1 Z" fill="${colour}" />
  </svg>`;

export default {
  id: "derby",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "Run for the Roses · The Giddy Up Derby",
  updateTitle: "Update Your Miles · The Giddy Up Derby",

  header: `
    <p class="kicker">The Giddy Up Derby</p>
    <h1>Run for the Roses</h1>`,
  updateHeader: `
    <p class="kicker">The Giddy Up Derby</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Lato:wght@400;700;900&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  // Rose petals drifting down the page.
  particles: { glyphs: [PETAL("#c8102e"), PETAL("#e0475f"), PETAL("#f08a9b")], count: 20 },

  peopleTitle: "The Field",
  backLabel: "Back to the races",

  // The race between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_HORSESHOE, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_CAP, label: "In the Field", value: count },
    { icon: ICON_ROSE, label: "Goal", value: `${GOAL} miles each` }
  ]
};
