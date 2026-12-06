// October: Halloween. Everyone has their own goal and their own flyer heading
// for the haunted house.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

/* Summary icons (48 x 48) */
const ICON_PUMPKIN = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M24 12 q-1 -7 5 -9" fill="none" stroke="#6fa83c" stroke-width="3.6" stroke-linecap="round" />
    <ellipse cx="24" cy="28" rx="21" ry="16" fill="#f07a14" />
    <path d="M14 14 Q 6 28 14 42 M34 14 Q 42 28 34 42" fill="none" stroke="#c95f0a" stroke-width="1.8" />
    <path d="M12 24 l6 -6 l2.4 6 Z M36 24 l-6 -6 l-2.4 6 Z M22 28 h4 l-2 3.6 Z" fill="#ffe26a" />
    <path d="M11 32 q13 11 26 0 l-3.6 0.4 l-2.4 3 l-3.4 -2.4 l-3.6 2.8 l-3.6 -2.8 l-3.4 2.4 l-2.4 -3 Z" fill="#ffe26a" />
  </svg>`;

const ICON_GHOST = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M9 44 V20 Q9 4 24 4 Q39 4 39 20 V44 L33.6 39 L28.8 44 L24 39 L19.2 44 L14.4 39 Z" fill="#f4f1ff" />
    <ellipse cx="18.4" cy="19" rx="2.8" ry="4" fill="#26183d" /><ellipse cx="29.6" cy="19" rx="2.8" ry="4" fill="#26183d" />
    <ellipse cx="24" cy="28.6" rx="3" ry="4" fill="#26183d" />
  </svg>`;

const ICON_HAT = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M13 36 L22 6 Q 23 3 27 5 L33 9 L28 10 L35 36 Z" fill="#8a4fd3" />
    <ellipse cx="24" cy="37" rx="21" ry="5.6" fill="#6d3bab" />
    <path d="M14.4 31 H33.6 L34.6 35 H13.4 Z" fill="#ff8a1f" />
    <rect x="21" y="30.4" width="6" height="5.4" rx="1" fill="none" stroke="#ffe26a" stroke-width="1.8" />
  </svg>`;

/* Particles */
const CORN = `
  <svg viewBox="0 0 20 24" aria-hidden="true">
    <path d="M10 1 L19 21 Q 10 25 1 21 Z" fill="#ffd23f" />
    <path d="M10 1 L13.6 9 H6.4 Z" fill="#fff" />
    <path d="M3.9 15 H16.1 L19 21 Q 10 25 1 21 Z" fill="#ff8a1f" />
  </svg>`;

const BAT = `
  <svg viewBox="0 0 28 16" aria-hidden="true">
    <path d="M14 6 q-7 -9 -14 -2 q6 0 7 6 q3.5 -4 7 0 q3.5 -4 7 0 q1 -6 7 -6 q-7 -7 -14 2 Z" fill="#8a6fc0" />
  </svg>`;

export default {
  id: "halloween",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "Spooky Miles · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · Spooky Miles",

  header: `
    <p class="kicker">Giddy Up Mile Club · Halloween</p>
    <h1>Spooky Miles</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club · Halloween</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Creepster&family=Nunito:wght@400;600;700;800&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  particles: { glyphs: [CORN, CORN, BAT], count: 16 },

  peopleTitle: "The Monster Squad",
  backLabel: "Back to the haunt",

  // The night sky between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_PUMPKIN, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_GHOST, label: "Monster Squad", value: count },
    { icon: ICON_HAT, label: "Goal", value: `${GOAL} miles each` }
  ]
};
