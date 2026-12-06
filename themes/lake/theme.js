// August: a day on the lake. Everyone has their own goal and their own pontoon
// boat on the cruise to the pier.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

const WAVE = `<path class="ls" d="M3 43 Q 9 38 15 43 T 27 43 T 39 43 T 45 42" />`;

/* Summary icons (48 x 48) */
const ICON_PONTOON = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M12 24 V9 M32 24 V9" stroke="#9aa5ad" stroke-width="1.8" />
    <path class="o" d="M7 10 Q7 5 12 5 H33 Q39 5 39 10 Z" />
    <rect class="l" x="5" y="23" width="36" height="8" rx="1.4" />
    <path d="M5 26.6 H41" stroke="#fff" stroke-width="1.6" />
    <path class="s" d="M4 32 H39 Q45 32 47 35 Q45 38 39 38 H4 Q2 38 2 35 Q2 32 4 32 Z" />
    ${WAVE}
  </svg>`;

const ICON_RING = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="14" fill="none" stroke="#e8701a" stroke-width="11" />
    <path d="M24 4.5 V15.5 M24 32.5 V43.5 M4.5 24 H15.5 M32.5 24 H43.5" stroke="#fff" stroke-width="6" />
    <circle cx="24" cy="24" r="19.5" fill="none" stroke="#17587f" stroke-width="1.4" stroke-dasharray="3 3" />
  </svg>`;

const ICON_PIER = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M30 14 V3" stroke="#9aa5ad" stroke-width="2" stroke-linecap="round" />
    <path class="o" d="M31 3.4 H42 L38.6 7.4 L42 11.4 H31 Z" />
    <path d="M10 26 V42 M24 26 V42 M38 26 V42" stroke="#6f5236" stroke-width="3.6" stroke-linecap="round" />
    <rect x="3" y="20" width="42" height="7" rx="1.6" fill="#b98a5e" />
    <path d="M13 20 V27 M24 20 V27 M35 20 V27" stroke="#8f6a45" stroke-width="1.2" />
    ${WAVE}
  </svg>`;

export default {
  id: "lake",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "Lake Days · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · Lake Days",

  header: `
    <p class="kicker">Giddy Up Mile Club · August</p>
    <h1>Lake Days</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club · August</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  peopleTitle: "The Boat Crew",
  backLabel: "Back to the lake",

  // The boat cruise between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_PONTOON, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_RING, label: "Boat Crew", value: count },
    { icon: ICON_PIER, label: "Goal", value: `${GOAL} miles each` }
  ]
};
