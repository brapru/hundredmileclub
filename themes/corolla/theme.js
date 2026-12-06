// June: the family's beach vacation in Corolla, NC. Everyone has their own goal
// and their own Jeep on the beach drive to the lighthouse.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

/* Summary icons (48 x 48) */
const ICON_JEEP = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="2" y="15" width="4" height="14" rx="2" fill="#17414e" />
    <path class="c" d="M6 31 V20 H9 V11.5 Q9 9 11.5 9 H26 L30 20 H41 Q44 20 44 23 V31 Z" />
    <path d="M12 12 H18.5 V19 H12 Z M21.5 12 H24.4 L27 19 H21.5 Z" fill="#fff" />
    <circle cx="15" cy="32" r="7" fill="#17414e" /><circle cx="35" cy="32" r="7" fill="#17414e" />
    <circle cx="15" cy="32" r="2.8" fill="#fff" /><circle cx="35" cy="32" r="2.8" fill="#fff" />
    <path class="ss" d="M3 44 Q 9 40 15 44 T 27 44 T 39 44 T 45 43" />
  </svg>`;

const ICON_SUN = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <circle class="y" cx="24" cy="20" r="9" />
    <path d="M24 3 V7 M24 33 V36 M7 20 H11 M37 20 H41 M12 8 L15 11 M36 8 L33 11" fill="none" stroke="#f6c356" stroke-width="3" stroke-linecap="round" />
    <path class="ss" d="M3 40 Q 9 34 15 40 T 27 40 T 39 40 T 45 38" />
  </svg>`;

const ICON_LIGHTHOUSE = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="b" d="M16 44 L19.5 18 H28.5 L32 44 Z" />
    <rect x="17" y="14" width="14" height="4" fill="#1e1e1e" />
    <rect class="y" x="20" y="6" width="8" height="8" />
    <path d="M18.5 6.5 Q24 -1 29.5 6.5 Z" fill="#1e1e1e" />
    <path d="M17 10 L5 6 M17 11.5 L5 15 M31 10 L43 6 M31 11.5 L43 15" fill="none" stroke="#f6c356" stroke-width="2" stroke-linecap="round" />
    <path class="ss" d="M6 44 H42" />
  </svg>`;

export default {
  id: "corolla",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "Corolla Miles · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · Corolla Miles",

  header: `
    <p class="kicker">Giddy Up Mile Club · Corolla, NC</p>
    <h1>Corolla Miles</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club · Corolla, NC</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Pacifico&family=Nunito:wght@400;600;700;800&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  peopleTitle: "The Beach Crew",
  backLabel: "Back to the beach",

  // The beach drive between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_JEEP, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_SUN, label: "Beach Crew", value: count },
    { icon: ICON_LIGHTHOUSE, label: "Goal", value: `${GOAL} miles each` }
  ]
};
