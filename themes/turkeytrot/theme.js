// November: the Turkey Trot. Everyone has their own goal and their own turkey
// in the race.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

/* Summary icons (48 x 48) */
const ICON_SHOE = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M4 18 Q 10 24 17 17 L30 27 Q 44 29 44 36 H4 Z" fill="#d2601a" />
    <path d="M3 36 H45 V39 Q45 42 42 42 H6 Q3 42 3 39 Z" fill="#fff" stroke="#e7d7bd" stroke-width="1" />
    <path d="M19 21 l4 -3.6 M23 24 l4 -3.6 M27 27 l4 -3.6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" />
    <path d="M6 30 H16" stroke="#e9a23b" stroke-width="3" stroke-linecap="round" />
    <path d="M0 14 h8 M1 22 h5 M0 30 h3" stroke="#c9b592" stroke-width="2.2" stroke-linecap="round" />
  </svg>`;

const ICON_TURKEY = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <g transform="translate(24 30)">
      ${[-75, -50, -25, 0, 25, 50, 75].map((a, i) => `<ellipse cx="0" cy="-15" rx="4.6" ry="13" transform="rotate(${a})" fill="${["#b5561f", "#e4572e", "#e9a23b"][i % 3]}" />`).join("")}
    </g>
    <ellipse cx="24" cy="33" rx="12" ry="11" fill="#7a4a22" />
    <circle cx="24" cy="20" r="6.6" fill="#9a6332" />
    <circle cx="21.6" cy="19" r="1.5" fill="#fff" /><circle cx="26.4" cy="19" r="1.5" fill="#fff" />
    <circle cx="21.8" cy="19.2" r="0.8" fill="#1c1c1c" /><circle cx="26.2" cy="19.2" r="0.8" fill="#1c1c1c" />
    <path d="M22 22 h4 l-2 3.4 Z" fill="#f2b134" />
    <ellipse cx="25.6" cy="26.6" rx="1.5" ry="2.8" fill="#d8342c" />
  </svg>`;

const ICON_PIE = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M4 34 L42 14 Q 46 24 44 34 Z" fill="#d2601a" />
    <path d="M4 34 H44 V38 Q44 41 41 41 H8 Z" fill="#e2b574" />
    <path d="M42 14 Q 46.6 13 47 18 Q 48 28 46 36 Q 45.6 39 44 38 Q 46 24 42 14 Z" fill="#e9c58a" />
    <path d="M22 17 q-5 -8 2 -11 q7 -1 8 5 q5 1 3 6 Z" fill="#fff" />
  </svg>`;

/* Particles: maple-ish leaves */
const LEAF = (colour) => `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2 L14.4 7 L19 5.4 L17.6 10.4 L22 12.6 L17.4 14.6 L18.4 19 L13.6 17.4 L12 22 L10.4 17.4 L5.6 19 L6.6 14.6 L2 12.6 L6.4 10.4 L5 5.4 L9.6 7 Z" fill="${colour}" />
  </svg>`;

export default {
  id: "turkeytrot",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "Turkey Trot · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · Turkey Trot",

  header: `
    <p class="kicker">Giddy Up Mile Club · November</p>
    <h1>Turkey Trot</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club · November</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@400;600;700;800;900&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  particles: { glyphs: [LEAF("#d2601a"), LEAF("#e9a23b"), LEAF("#b3402c")], count: 18 },

  peopleTitle: "The Flock",
  backLabel: "Back to the race",

  // The race between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_SHOE, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_TURKEY, label: "In the Flock", value: count },
    { icon: ICON_PIE, label: "Goal", value: `${GOAL} miles each` }
  ]
};
