// Shared engine for both pages: which month it is, which theme that month uses,
// and reading/writing miles in Firebase.

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getDatabase, ref, onValue, update } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import { firebaseConfig } from "../firebase-config.js";
import { THEMES, themeNameForMonth } from "../themes/index.js";

const params = new URLSearchParams(location.search);

/* ---------- Month ---------- */

// "2026-12". Add ?month=2027-02 to the address to preview another month
// (its theme AND its miles).
export const monthKey = (() => {
  const override = params.get("month");
  if (override && /^\d{4}-(0[1-9]|1[0-2])$/.test(override)) return override;
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
})();

export const monthLabel = (() => {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
})();

/* ---------- Miles ----------
   Each person lives at people/{id} with a name. Their miles are stored per month
   at people/{id}/monthly/{YYYY-MM}, so a new month starts at zero on its own and
   earlier months are kept.

   Before monthly storage existed there was a single running total at
   people/{id}/miles. That total belongs to December 2026, so December 2026 reads
   it as a fallback and keeps it up to date. */

const LEGACY_MONTH = "2026-12";

const db = getDatabase(initializeApp(firebaseConfig));

function milesThisMonth(person) {
  const stored = person.monthly?.[monthKey];
  if (stored != null) return Number(stored) || 0;
  if (monthKey === LEGACY_MONTH) return Number(person.miles) || 0;
  return 0;
}

// Calls onPeople([{ id, name, inspiredBy, miles }]) now and on every change.
export function watchPeople(onPeople, onError) {
  onValue(ref(db, "people"), (snapshot) => {
    const people = Object.entries(snapshot.val() || {})
      .filter(([, person]) => person)
      .map(([id, person]) => ({
        id,
        name: person.name,
        inspiredBy: person.inspiredBy || "",
        miles: milesThisMonth(person)
      }));
    onPeople(people);
  }, onError);
}

export function saveMiles(personId, miles) {
  const changes = { [`monthly/${monthKey}`]: miles };
  if (monthKey === LEGACY_MONTH) changes.miles = miles;
  return update(ref(db, `people/${personId}`), changes);
}

/* ---------- Theme ---------- */

function addLink(attrs) {
  const link = document.createElement("link");
  for (const [name, value] of Object.entries(attrs)) link.setAttribute(name, value);
  document.head.appendChild(link);
  return link;
}

function loadStylesheet(href) {
  return new Promise((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.onload = link.onerror = resolve;
    document.head.appendChild(link);
  });
}

function makeParticles({ glyphs, count }) {
  let html = "";
  for (let i = 0; i < count; i++) {
    const left = Math.random() * 100;
    const size = 0.5 + Math.random() * 1.4;
    const duration = 7 + Math.random() * 11;
    const delay = -Math.random() * 15;
    const drift = (Math.random() * 120 - 60).toFixed(0);
    const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
    html += `<span class="flake" style="left:${left}%;font-size:${size}rem;` +
      `animation-duration:${duration}s;animation-delay:${delay}s;--drift:${drift}px;">${glyph}</span>`;
  }
  document.getElementById("particles").innerHTML = html;
}

// Gradient used by the default progress ring; themes recolour it with --ring-1/--ring-2.
const RING_GRADIENT = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs>
      <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:var(--ring-1)"></stop>
        <stop offset="100%" style="stop-color:var(--ring-2)"></stop>
      </linearGradient>
    </defs>
  </svg>`;

// Picks the theme (?theme=name wins, otherwise the month decides), applies its
// look to the page and returns it.
export async function loadTheme() {
  const requested = params.get("theme");
  const name = requested && THEMES[requested] ? requested : themeNameForMonth(monthKey);
  const theme = (await THEMES[name]()).default;

  try {
    document.documentElement.dataset.theme = theme.id;
    if (theme.fonts) addLink({ rel: "stylesheet", href: theme.fonts });
    await Promise.all((theme.css || []).map(loadStylesheet));

    if (theme.favicon?.svg) addLink({ rel: "icon", type: "image/svg+xml", href: theme.favicon.svg });
    if (theme.favicon?.png) addLink({ rel: "icon", type: "image/png", sizes: "32x32", href: theme.favicon.png });
    if (theme.favicon?.touch) addLink({ rel: "apple-touch-icon", href: theme.favicon.touch });

    document.getElementById("sprite").innerHTML = RING_GRADIENT + (theme.sprite || "");
    if (theme.particles) makeParticles(theme.particles);
  } finally {
    showPage();
  }
  return theme;
}

// The page stays hidden until its theme is ready, so there's no flash of unstyled content.
export function showPage() {
  document.body.classList.remove("loading");
}

// Keep ?theme= / ?month= when moving between the two pages.
export function keepParamsOnLinks() {
  if (!location.search) return;
  for (const link of document.querySelectorAll("a[data-nav]")) {
    link.href = link.getAttribute("href") + location.search;
  }
}
