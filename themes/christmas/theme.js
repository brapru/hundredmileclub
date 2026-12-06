// December: the family walks the 90 miles from Nazareth to Bethlehem together.
// Unlike other months this is one shared goal, shown as an animated map.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";
import { mountScene } from "./scene.js";
import { SPRITE, ICON_MILES, ICON_TRAVELERS, ICON_DESTINATION } from "./icons.js";

const here = (file) => new URL(file, import.meta.url).href;
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}" /></svg>`;

const GOAL = 90;

export default {
  id: "christmas",

  // Combined miles for the whole family.
  goal: GOAL,

  title: "Nazareth to Bethlehem · Giddy Up Christmas Journey",
  updateTitle: "Update Your Miles · Nazareth to Bethlehem",

  header: `
    <p class="kicker">The Giddy Up Christmas Journey</p>
    <h1>Nazareth <span class="amp">to</span> Bethlehem</h1>`,
  updateHeader: `
    <p class="kicker">The Giddy Up Christmas Journey</p>
    <h1>Update Your Miles</h1>`,

  css: [here("./theme.css"), here("./scene.css")],
  fonts: "https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@400;700&family=Spectral:ital,wght@0,400;0,600;1,400&display=swap",
  favicon: { svg: here("./favicon.svg"), png: here("./favicon-32.png"), touch: here("./favicon-192.png") },

  // Falling snow. ︎ forces the plain text glyph so phones don't swap in a colour emoji.
  particles: { glyphs: ["❄︎", "❅︎", "❆︎", "•"], count: 46 },

  sprite: SPRITE,
  updateLabel: `${icon("gift")}Update your miles`,
  backLabel: `${icon("back")}Back to the journey`,
  peopleTitle: `${icon("tree")}Our Travelers${icon("tree")}`,

  updateNotice:
    "This page sets your <strong>total miles</strong> directly. If you ran or walked, do the math on your " +
    "side and enter your updated total here — every mile moves us closer to Bethlehem.",
  currentTotal: (miles) => `Current total: <strong>${formatMiles(miles)}</strong> miles toward Bethlehem`,

  // The map between the header and the summary.
  mountScene,

  summary: ({ total, count }) => [
    { icon: ICON_MILES, label: "Miles Together", value: formatMiles(total) },
    { icon: ICON_TRAVELERS, label: "Travelers", value: count },
    { icon: ICON_DESTINATION, label: "Destination", value: `Bethlehem · ${GOAL} mi` }
  ],

  // Each person's miles in a wreath, with their share of the shared goal.
  renderCard(person) {
    const share = clamp((person.miles / GOAL) * 100, 0, 100);
    return `
      <div class="name">${escapeHtml(person.name)}</div>
      <div class="badge">
        <svg viewBox="0 0 134 134" aria-hidden="true">
          <circle cx="67" cy="67" r="58" fill="none" stroke="#1f6f43" stroke-width="12" />
          <circle cx="67" cy="67" r="58" fill="none" stroke="#2fa05f" stroke-width="12"
            stroke-dasharray="6 20" stroke-linecap="round" />
          <circle cx="67" cy="67" r="50" fill="none" stroke="#e9b949" stroke-width="2" />
          <!-- berries -->
          <circle cx="67" cy="9" r="4" fill="#c62d32" />
          <circle cx="60" cy="13" r="3" fill="#e0474d" />
          <circle cx="74" cy="13" r="3" fill="#e0474d" />
          <!-- bow -->
          <path d="M58 122 L67 128 L76 122 L74 132 L60 132 Z" fill="#c62d32" />
          <circle cx="67" cy="127" r="3" fill="#8c1f22" />
        </svg>
        <div class="badge-text">
          <div class="miles">${formatMiles(person.miles)}</div>
          <div class="unit">miles</div>
        </div>
      </div>
      <div class="mini-track"><div class="mini-fill" style="width:${share}%"></div></div>
      <div class="status"><strong>${share.toFixed(0)}%</strong> of the journey</div>
      ${person.inspiredBy ? `
        <div class="inspired">
          <a href="${escapeHtml(person.inspiredBy)}" target="_blank" rel="noopener noreferrer">${icon("sparkle")} Inspired by</a>
        </div>` : ""}`;
  }
};
