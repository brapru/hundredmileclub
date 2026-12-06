// July: the Fourth of July. Everyone has their own goal and their own rocket
// in the fireworks show.

import { formatMiles } from "../../js/util.js";
import { mountScene } from "./scene.js";

const here = (file) => new URL(file, import.meta.url).href;

const GOAL = 50;

const STAR_PATH = "M12 1.6 l3.1 6.6 l7.2 0.9 l-5.3 5 l1.4 7.1 L12 17.7 l-6.4 3.5 l1.4 -7.1 l-5.3 -5 l7.2 -0.9 Z";

/* Summary icons (48 x 48) */
const ICON_BURST = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="rs" d="M24 16 V4 M24 32 V44 M16 24 H4 M32 24 H44" />
    <path class="ws" d="M18.3 18.3 L10 10 M29.7 18.3 L38 10 M18.3 29.7 L10 38 M29.7 29.7 L38 38" />
    <path class="bs" d="M21 16.6 L17.6 8 M27 16.6 L30.4 8 M21 31.4 L17.6 40 M27 31.4 L30.4 40" />
    <circle class="y" cx="24" cy="24" r="4" />
  </svg>`;

const ICON_STARS = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <path class="w" transform="translate(9 3) scale(1.25)" d="${STAR_PATH}" />
    <path class="r" transform="translate(2 24) scale(0.85)" d="${STAR_PATH}" />
    <path class="b" transform="translate(26 25) scale(0.85)" d="${STAR_PATH}" />
  </svg>`;

const ICON_ROCKET = `
  <svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
    <g transform="rotate(35 24 24)">
      <path d="M24 30 V46" stroke="#c9a877" stroke-width="2.4" stroke-linecap="round" />
      <path class="y" d="M19.6 32 Q24 44 28.4 32 Z" />
      <path class="r" d="M18 26 L13 34 L18 31.6 Z M30 26 L35 34 L30 31.6 Z" />
      <rect class="w" x="18" y="12" width="12" height="20" rx="1.4" />
      <rect class="b" x="18" y="18" width="12" height="3.6" /><rect class="b" x="18" y="25" width="12" height="3.6" />
      <path class="r" d="M17 12.6 Q24 -5 31 12.6 Z" />
    </g>
  </svg>`;

const STAR = (colour) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR_PATH}" fill="${colour}" /></svg>`;

export default {
  id: "fourth",

  // Miles each person aims for this month.
  goal: GOAL,

  title: "Stars, Stripes & Miles · Giddy Up Mile Club",
  updateTitle: "Update Your Miles · Stars, Stripes & Miles",

  header: `
    <p class="kicker">Giddy Up Mile Club · July 4th</p>
    <h1>Stars, Stripes &amp; Miles</h1>`,
  updateHeader: `
    <p class="kicker">Giddy Up Mile Club · July 4th</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Nunito:wght@400;600;700;800&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  // Red, white and blue stars drifting down the page.
  particles: { glyphs: [STAR("#ee4b58"), STAR("#ffffff"), STAR("#5d8df0")], count: 22 },

  peopleTitle: "The Fireworks Crew",
  backLabel: "Back to the show",

  // The fireworks between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_BURST, label: "Total Combined", value: `${formatMiles(total)} miles` },
    { icon: ICON_STARS, label: "Fireworks Crew", value: count },
    { icon: ICON_ROCKET, label: "Goal", value: `${GOAL} miles each` }
  ]
};
