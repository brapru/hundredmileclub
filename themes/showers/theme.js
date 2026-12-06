// April: spring showers. Everyone has their own goal and their own plant to grow.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

/* Summary icons (48 x 48) */
const ICON_DROP = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="b" d="M24 4 C 14 18 9 25 9 31 a15 15 0 0 0 30 0 C 39 25 34 18 24 4 Z" />
    <path d="M17 31 a7 7 0 0 0 6 7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity="0.8" />
  </svg>`;

const ICON_SPROUT = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="gs" d="M24 44 V22" />
    <path class="g" d="M24 24 C 12 26 6 18 6 9 C 17 8 24 14 24 24 Z" />
    <path class="g" d="M24 30 C 34 31 42 25 42 16 C 32 15 24 21 24 30 Z" />
  </svg>`;

const ICON_FLOWER = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="gs" d="M24 46 V26" />
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse class="p" cx="24" cy="9.5" rx="6.6" ry="8.5" transform="rotate(${a} 24 18)" />`).join("")}
    <circle class="y" cx="24" cy="18" r="5.4" />
  </svg>`;

const PETAL = (colour) => `
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 1 C 16 5 18 12 10 19 C 2 12 4 5 10 1 Z" fill="${colour}" />
  </svg>`;

export default {
  id: "showers",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "April Showers · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · April Showers",

  header: `
    <p class="kicker">Giddy Up Mile Club</p>
    <h1>April Showers</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito:wght@400;600;700;800&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  // Blossom petals drifting down the page.
  particles: { glyphs: [PETAL("#ffb3cd"), PETAL("#ffd0df"), PETAL("#ffffff")], count: 22 },

  peopleTitle: "The Gardeners",
  backLabel: "Back to the garden",

  // The garden between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_DROP, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_SPROUT, label: "Gardeners", value: count },
    { icon: ICON_FLOWER, label: "Goal", value: `${GOAL} miles each` }
  ]
};
