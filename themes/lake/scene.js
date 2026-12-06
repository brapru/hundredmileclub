// August's scene: a day on the lake. Everyone captains a pontoon boat across
// the water from the cabin to the pier on the far side.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

/* ---------- Pontoon boats ---------- */

// [railing panels, canopy, flag]
const BOATS = [
  ["#1f6f9c", "#f6f1e1", "#f07c1f"],
  ["#c8402c", "#f6f1e1", "#1f6f9c"],
  ["#2f7d5b", "#f3d27a", "#c8402c"],
  ["#f6f1e1", "#1f6f9c", "#f07c1f"],
  ["#f07c1f", "#f6f1e1", "#2f7d5b"],
  ["#3b3f52", "#c8402c", "#f3d27a"],
  ["#7a5fc0", "#f6f1e1", "#f07c1f"],
  ["#19a3a8", "#f3d27a", "#c8402c"]
];

const SHIRTS = ["#f07c1f", "#e85d9a", "#f3d27a", "#7fc86a", "#3a6fd8", "#c8402c"];

// Facing right, with the waterline at y = 0.
function pontoon([rail, canopy, flag], i) {
  const head = (x, shirt, cap) => `
    <g class="l-rider">
      <rect x="${x - 3.4}" y="-24" width="6.8" height="7" rx="2.6" fill="${shirt}" />
      <circle cx="${x}" cy="-27.4" r="3.1" fill="#f0c9a0" />
      ${cap ? `<path d="M${x - 3.3} -28 a3.3 3.4 0 0 1 6.6 0 Z" fill="${cap}" /><path d="M${x + 2.4} -28 h3" stroke="${cap}" stroke-width="1.3" stroke-linecap="round" />` : ""}
    </g>`;

  return `
    <svg class="l-boat" viewBox="-52 -50 104 58" aria-hidden="true">
      <!-- wash round the hull -->
      <g class="l-spray" fill="#fff">
        <circle cx="-44" cy="-1" r="3" /><circle cx="-44" cy="-1" r="3" /><circle cx="-44" cy="-1" r="3" />
      </g>
      <g class="l-rock">
        <!-- flag at the stern -->
        <path d="M-37 -19 L-39.4 -40" stroke="#c9ced2" stroke-width="0.9" />
        <path class="l-pennant" d="M-39.4 -40 l10 2.8 l-9.4 3.4 Z" fill="${flag}" />
        <!-- canopy -->
        <path d="M-24 -19 V-38 M10 -19 V-38" stroke="#aeb7bf" stroke-width="1.3" />
        <path d="M-30 -37 Q-30 -43 -24 -43 H12 Q20 -43 20 -37 Z" fill="${canopy}" stroke="rgba(0,0,0,0.2)" stroke-width="0.6" />
        <!-- everyone aboard -->
        ${head(-15, SHIRTS[i % SHIRTS.length])}${head(-5, SHIRTS[(i + 3) % SHIRTS.length])}${head(19, SHIRTS[(i + 1) % SHIRTS.length], flag)}
        <!-- outboard motor -->
        <rect x="-45" y="-17" width="6.4" height="11" rx="2" fill="#2b2f3a" />
        <rect x="-43" y="-7" width="2.6" height="9" fill="#2b2f3a" />
        <!-- railing panels and the gate -->
        <rect x="-38" y="-20" width="74" height="11.4" rx="1.6" fill="${rail}" stroke="rgba(0,0,0,0.22)" stroke-width="0.6" />
        <path d="M-38 -15 H36" stroke="rgba(255,255,255,0.75)" stroke-width="1.6" />
        <rect x="1" y="-20" width="8" height="11.4" fill="rgba(0,0,0,0.16)" />
        <path d="M-38 -20.4 H36" stroke="#c9ced2" stroke-width="1.3" stroke-linecap="round" />
        <rect x="25" y="-23" width="6" height="3.4" rx="1" fill="#2b2f3a" />
        <!-- deck and the pontoon tube -->
        <rect x="-39" y="-9.4" width="77" height="3" fill="#3b3f52" />
        <path d="M-40 -6.6 H36 Q46 -6.6 49 -2 Q46 3.4 36 3.4 H-40 Q-43 3.4 -43 -1.6 Q-43 -6.6 -40 -6.6 Z" fill="#d6dce1" />
        <path d="M-40 -6.6 H36 Q46 -6.6 49 -2 H-43 Q-43 -6.6 -40 -6.6 Z" fill="#eef2f5" />
        <path d="M-20 -6.6 V3.4 M4 -6.6 V3.4 M28 -6.6 V3.4" stroke="rgba(0,0,0,0.12)" stroke-width="0.7" />
      </g>
      <!-- ripples along the hull -->
      <path class="l-lap" d="M-50 2 q5 -3.4 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="1.5" stroke-linecap="round" />
    </svg>`;
}

/* ---------- Shoreline ---------- */

function treeline() {
  let out = "";
  for (let x = -6; x < 1010; x += 15 + ((x * 13) % 9)) {
    const h = 26 + ((x * 7) % 22);
    out += `<path d="M${x} 96 L${x + 9} ${96 - h} L${x + 18} 96 Z" fill="${(x * 3) % 2 ? "#1f5a3f" : "#256b4a"}" />`;
  }
  return out;
}

const SHORE = `
  <svg class="l-shore" viewBox="0 0 1000 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M0 70 Q 160 20 330 56 T 640 44 T 1000 60 V110 H0 Z" fill="#8fbf8a" />
    <path d="M0 84 Q 220 50 470 76 T 1000 70 V110 H0 Z" fill="#5fa06c" />
    ${treeline()}
    <rect x="0" y="94" width="1000" height="16" fill="#3f7f55" />
  </svg>`;

const CABIN = `
  <svg class="l-cabin" viewBox="0 0 90 70" aria-hidden="true">
    <rect x="62" y="6" width="9" height="20" fill="#7a6a5c" />
    <g class="l-chimney" fill="rgba(255,255,255,0.7)"><circle cx="66" cy="2" r="3.4" /><circle cx="66" cy="2" r="3.4" /></g>
    <rect x="10" y="30" width="70" height="38" fill="#9a6a42" />
    <path d="M10 39 H80 M10 48 H80 M10 57 H80" stroke="#7d5433" stroke-width="1.2" />
    <path d="M3 32 L45 6 L87 32 Z" fill="#b3402c" />
    <rect x="38" y="44" width="14" height="24" fill="#5a3a22" />
    <rect x="17" y="40" width="14" height="12" fill="#ffe9a8" stroke="#f6f1e1" stroke-width="1.6" />
    <rect x="59" y="40" width="14" height="12" fill="#ffe9a8" stroke="#f6f1e1" stroke-width="1.6" />
  </svg>`;

const BOATHOUSE = `
  <svg class="l-boathouse" viewBox="0 0 80 62" aria-hidden="true">
    <rect x="8" y="24" width="64" height="38" fill="#f6f1e1" />
    <path d="M8 33 H72 M8 42 H72 M8 51 H72" stroke="#dcd5c0" stroke-width="1" />
    <path d="M2 26 L40 4 L78 26 Z" fill="#1f6f9c" />
    <path d="M22 62 V40 Q40 30 58 40 V62 Z" fill="#1b4f6e" />
    <circle cx="40" cy="18" r="5" fill="none" stroke="#f07c1f" stroke-width="3" />
    <path d="M40 13 V23 M35 18 H45" stroke="#f6f1e1" stroke-width="1.2" />
  </svg>`;

const SAILBOAT = `
  <svg class="l-sail" viewBox="0 0 40 44" aria-hidden="true">
    <path d="M19 4 V34" stroke="#6b5a4c" stroke-width="1.4" />
    <path d="M21 5 L36 32 H21 Z" fill="#fff" /><path d="M17 10 L6 32 H17 Z" fill="#f3d27a" />
    <path d="M3 35 H37 L32 42 H8 Z" fill="#c8402c" />
  </svg>`;

const duck = (cls, size) => `
  <svg class="l-duck ${cls}" style="width:${size}px" viewBox="0 0 30 22" aria-hidden="true">
    <path d="M3 14 Q 3 8 12 9 Q 17 9 19 11 L19 6 a4.6 4.6 0 1 1 6 4 Q 26 20 16 20 H9 Q3 20 3 14 Z" fill="#f3d27a" />
    <path d="M26.4 5.4 l3.4 1.4 l-3.4 1.2 Z" fill="#f07c1f" />
    <circle cx="23" cy="5" r="0.9" fill="#1c1c1c" />
    <path d="M8 13 q4 4 9 0" fill="none" stroke="#d9b450" stroke-width="1.4" stroke-linecap="round" />
  </svg>`;

const FISH = `
  <div class="l-jump">
    <svg viewBox="0 0 30 16" aria-hidden="true">
      <path d="M2 8 Q 12 -2 23 8 Q 12 18 2 8 Z" fill="#7fb7c9" />
      <path d="M22 8 L29 2 V14 Z" fill="#5c9bb0" />
      <circle cx="7.4" cy="6.6" r="1.1" fill="#16323d" />
    </svg>
    <i></i>
  </div>`;

/* ---------- Scene ---------- */

export function mountScene(container, goal) {
  container.innerHTML = `
    <section class="lake" aria-label="Boat cruise: each person's progress toward ${goal} miles">
      <div class="l-head">
        <h2>Cruise to the pier</h2>
        <span>${goal} miles each</span>
      </div>
      <div class="l-view">
        <div class="l-sun"></div>
        <svg class="l-cloud one" viewBox="0 0 120 50" aria-hidden="true"><path d="M22 44 a16 16 0 0 1 2 -31 a22 22 0 0 1 41 -4 a18 18 0 0 1 31 9 a13.5 13.5 0 0 1 0 26 Z" /></svg>
        <svg class="l-cloud two" viewBox="0 0 120 50" aria-hidden="true"><path d="M22 44 a16 16 0 0 1 2 -31 a22 22 0 0 1 41 -4 a18 18 0 0 1 31 9 a13.5 13.5 0 0 1 0 26 Z" /></svg>
        ${SHORE}${CABIN}${BOATHOUSE}
        <div class="l-far">
          <i class="l-glint"></i>
          ${SAILBOAT}
          <div class="l-ducks">${duck("", 22)}${duck("small", 13)}${duck("small b", 13)}${duck("small c", 13)}</div>
          ${FISH}
        </div>
      </div>
      <div class="l-water">
        <div class="l-pier"></div>
        <div class="l-rows"></div>
      </div>
    </section>`;

  const holder = container.querySelector(".l-rows");
  const rows = new Map(); // person id -> row element

  function update(total, people) {
    const seen = new Set();

    people.forEach((person, i) => {
      seen.add(person.id);
      let row = rows.get(person.id);
      if (!row) {
        row = document.createElement("div");
        row.className = "l-row";
        row.style.setProperty("--bob", `${(2.2 + (i % 4) * 0.3).toFixed(1)}s`);
        row.style.setProperty("--offset", `${(-(i * 0.47) % 2).toFixed(2)}s`);
        row.innerHTML = `
          <div class="l-vessel">
            ${pontoon(BOATS[i % BOATS.length], i)}
            <span class="l-label"><b>${escapeHtml(person.name)}</b> <i></i></span>
          </div>`;
        holder.appendChild(row);
        rows.set(person.id, row);
      }

      const pct = clamp((person.miles / goal) * 100, 0, 100);
      row.style.setProperty("--pct", pct.toFixed(2));
      row.classList.toggle("idle", person.miles <= 0);
      row.classList.toggle("done", person.miles >= goal);
      // near the pier the label moves behind the boat so it stays on screen
      row.classList.toggle("flip", pct > 55);
      row.querySelector(".l-label i").textContent = formatMiles(person.miles);
    });

    for (const [id, row] of rows) {
      if (!seen.has(id)) { row.remove(); rows.delete(id); }
    }
  }

  return { update };
}
