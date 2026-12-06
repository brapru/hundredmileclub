// June's scene: a beach drive in Corolla, NC. Everyone takes a Jeep (Wranglers
// and Gladiators) along the sand from the beach house to the Currituck Beach
// Lighthouse. Behind them the surf rolls in and the wild horses wander the beach.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

/* ---------- Landmarks ---------- */

// Currituck Beach Lighthouse: unpainted red brick with a black lantern room.
const LIGHTHOUSE = `
  <svg class="c-lighthouse" viewBox="0 0 80 240" aria-hidden="true">
    <g class="c-beam" fill="rgba(255, 240, 170, 0.34)">
      <path d="M40 35 L-70 18 L-70 52 Z" />
      <path d="M40 35 L150 18 L150 52 Z" />
    </g>
    <!-- keeper's house -->
    <rect x="1" y="213" width="23" height="21" fill="#f4efe2" />
    <path d="M-1 214 L12.5 201 L26 214 Z" fill="#8f3a25" />
    <rect x="9" y="221" width="6" height="13" fill="#5a6b78" />
    <!-- tower -->
    <path d="M26 232 L33 52 H47 L54 232 Z" fill="#a8482f" />
    <path d="M40 52 H47 L54 232 H40 Z" fill="#7d3423" opacity="0.45" />
    <path d="${Array.from({ length: 12 }, (_, i) => `M${(33 - (i + 1) * 0.54).toFixed(1)} ${66 + i * 14} H${(47 + (i + 1) * 0.54).toFixed(1)}`).join(" ")}"
      stroke="rgba(0,0,0,0.13)" stroke-width="1" />
    <g fill="#2b1a14">
      <rect x="38" y="84" width="4" height="9" rx="2" /><rect x="38" y="134" width="4" height="9" rx="2" />
      <rect x="38" y="184" width="4" height="9" rx="2" />
    </g>
    <rect x="22" y="228" width="36" height="12" fill="#7d3423" />
    <!-- gallery and lantern room -->
    <rect x="28" y="46" width="24" height="6" fill="#1e1e1e" />
    <path d="M27 39 H53 M28 39 V46 M34 39 V46 M40 39 V46 M46 39 V46 M52 39 V46" stroke="#1e1e1e" stroke-width="1.4" />
    <rect x="33" y="25" width="14" height="21" fill="#2b2b2b" />
    <rect class="c-lamp" x="35" y="27.5" width="10" height="15" fill="#ffe89a" />
    <path d="M40 27.5 V42.5" stroke="#2b2b2b" stroke-width="1" />
    <path d="M31.5 26 Q40 11 48.5 26 Z" fill="#1e1e1e" />
    <path d="M40 17 V8" stroke="#1e1e1e" stroke-width="1.6" /><circle cx="40" cy="7" r="2" fill="#1e1e1e" />
  </svg>`;

// A beach house up on pilings.
const HOUSE = `
  <svg class="c-house" viewBox="0 0 110 100" aria-hidden="true">
    <path d="M18 62 V100 M40 62 V100 M70 62 V100 M92 62 V100" stroke="#8a6a4a" stroke-width="4" />
    <path d="M18 80 L40 64 M70 64 L92 80" stroke="#8a6a4a" stroke-width="2" />
    <rect x="10" y="28" width="90" height="36" fill="#7fc4c9" />
    <path d="M10 37 H100 M10 46 H100 M10 55 H100" stroke="#68aeb4" stroke-width="1" />
    <path d="M4 30 L55 5 L106 30 Z" fill="#5a6b78" />
    <rect x="20" y="36" width="16" height="15" fill="#fdfaf0" stroke="#fff" stroke-width="2" />
    <rect x="72" y="36" width="16" height="15" fill="#fdfaf0" stroke="#fff" stroke-width="2" />
    <rect x="48" y="38" width="14" height="26" fill="#f0654a" />
    <rect x="5" y="56" width="100" height="3" fill="#fff" />
    <path d="${Array.from({ length: 13 }, (_, i) => `M${7 + i * 8} 56 V66`).join(" ")}" stroke="#fff" stroke-width="1.6" />
    <rect x="5" y="64" width="100" height="3.4" fill="#e9e2cf" />
    <path d="M100 66 L110 100" stroke="#e9e2cf" stroke-width="4" />
  </svg>`;

const UMBRELLA = `
  <svg class="c-umbrella" viewBox="0 0 60 50" aria-hidden="true">
    <path d="M30 12 L34 48" stroke="#8a6a4a" stroke-width="2" />
    <path d="M4 22 Q 30 -8 56 22 Z" fill="#f0654a" />
    <path d="M17 22 Q 22 4 30 3 Q 26 10 25 22 Z M43 22 Q 38 4 30 3 Q 34 10 35 22 Z" fill="#fff" />
    <rect x="2" y="43" width="20" height="4" rx="1" fill="#f2c14e" />
    <rect x="40" y="44" width="18" height="4" rx="1" fill="#1b8a9c" />
  </svg>`;

const seaOats = (left, delay) => `
  <svg class="c-oats" style="left:${left}%;animation-delay:${delay}s" viewBox="0 0 30 40" aria-hidden="true">
    <path d="M15 40 Q 12 22 6 6 M15 40 Q 15 20 16 2 M15 40 Q 19 24 25 9" fill="none" stroke="#b9a05a" stroke-width="1.4" stroke-linecap="round" />
    <path d="M6 6 q-3 4 -1 9 M16 2 q-3 5 0 10 M25 9 q-1 5 2 9" fill="none" stroke="#d9c078" stroke-width="2.6" stroke-linecap="round" />
    <path d="M15 40 Q 8 32 3 30 M15 40 Q 22 32 28 31" fill="none" stroke="#8fa862" stroke-width="1.4" stroke-linecap="round" />
  </svg>`;

/* ---------- Wildlife ---------- */

// One of the Corolla wild horses, walking. Legs hang from their own 0,0 so the
// walk animation can swing them.
function wildHorse(coat, mane, scale, x, delay) {
  const leg = (lx, cls) => `
    <g transform="translate(${lx},-17)">
      <path class="c-step ${cls}" d="M0 0 V16" stroke="${coat}" stroke-width="3.2" stroke-linecap="round" style="animation-delay:${delay}s" />
    </g>`;
  return `
    <svg class="c-mustang" style="left:${x}px;width:${(58 * scale).toFixed(0)}px" viewBox="-30 -44 62 46" aria-hidden="true">
      <g style="filter:brightness(0.75)">${leg(-9, "b")}${leg(9.5, "a")}</g>
      <g transform="translate(-14,-24)"><path class="c-swish" d="M0 0 q-9 2 -9 16 q4 -9 9 -11 Z" fill="${mane}" /></g>
      <ellipse cx="0" cy="-22" rx="15" ry="7.2" fill="${coat}" />
      <path d="M7 -27 L17 -39 L23 -35.5 L14 -18 Z" fill="${coat}" />
      <path d="M16 -41 L27.5 -37 Q30 -35 28 -32.6 L20.5 -32.4 L15 -36 Z" fill="${coat}" />
      <path d="M17.2 -40.6 l0.9 -4 l2.2 3.2 Z" fill="${coat}" />
      <path d="M8 -28 L16.6 -39.6 L14.2 -40.6 L5 -30 Z" fill="${mane}" />
      <circle cx="22.6" cy="-37.4" r="0.8" fill="#16100c" />
      ${leg(-11, "a")}${leg(8, "b")}
    </svg>`;
}

const HERD = `
  <div class="c-herd">
    ${wildHorse("#6b3d22", "#1f120b", 1, 0, 0)}
    ${wildHorse("#2e2a28", "#141210", 0.92, 56, -0.4)}
    ${wildHorse("#9a5a30", "#5a2f14", 0.62, 106, -0.7)}
  </div>`;

const PELICANS = `
  <svg class="c-pelicans" viewBox="0 0 110 40" aria-hidden="true">
    <g fill="none" stroke="#4a5a66" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path class="c-wing" d="M4 22 q8 -9 15 -1 q8 -8 15 1" />
      <path class="c-wing late" d="M38 12 q8 -9 15 -1 q8 -8 15 1" />
      <path class="c-wing" d="M74 24 q8 -9 15 -1 q8 -8 15 1" />
    </g>
  </svg>`;

const CRAB = `
  <svg class="c-crab" viewBox="0 0 34 22" aria-hidden="true">
    <g class="c-scuttle" stroke="#c8402c" stroke-width="1.8" stroke-linecap="round" fill="none">
      <path d="M8 14 L2 18 M9 16 L4 21 M26 14 L32 18 M25 16 L30 21" />
    </g>
    <path d="M7 10 L3 5 M27 10 L31 5" stroke="#c8402c" stroke-width="2" stroke-linecap="round" />
    <circle cx="3" cy="4" r="2.6" fill="#e2553c" /><circle cx="31" cy="4" r="2.6" fill="#e2553c" />
    <ellipse cx="17" cy="13" rx="10" ry="6.5" fill="#e2553c" />
    <path d="M14 8 V4 M20 8 V4" stroke="#c8402c" stroke-width="1.4" />
    <circle cx="14" cy="3.6" r="1.3" fill="#1c1c1c" /><circle cx="20" cy="3.6" r="1.3" fill="#1c1c1c" />
  </svg>`;

/* ---------- Jeeps ---------- */

// [body, top, flag]
const PAINT = [
  ["#d8342c", "#2b2b2b", "#f2c14e"], // red
  ["#19a3a8", "#fdfaf0", "#f0654a"], // teal
  ["#f2b632", "#2b2b2b", "#1b8a9c"], // yellow
  ["#5d7f4a", "#2b2b2b", "#f2c14e"], // green
  ["#f07a2c", "#fdfaf0", "#3a6fd8"], // orange
  ["#f4f1ea", "#2b2b2b", "#e85d9a"], // white
  ["#3a6fd8", "#fdfaf0", "#f0654a"], // blue
  ["#8a5fd0", "#2b2b2b", "#7fc86a"]  // purple
];

// Where the parts sit on each model. x runs back (negative) to front; the ground is y = 0.
const MODELS = {
  // short and boxy, spare tyre on the back
  wrangler: { back: -30, front: 33, rear: -17, lead: 20, cab: [-29, 7], pillar: 11, windows: [[-25, -13], [-9, 4.5]], head: -1.5 },
  // longer, with a pickup bed full of beach gear
  gladiator: { back: -43, front: 40, rear: -27, lead: 27, cab: [-10, 14], pillar: 18, windows: [[-7, 1], [4, 11.5]], head: 8 }
};

function wheel(x) {
  return `
    <circle cx="${x}" cy="-10" r="11.4" fill="#1c1c1c" />
    <g transform="translate(${x},-9)">
      <circle r="9" fill="#2b2b2b" />
      <circle r="5" fill="#c9ced2" />
      <g class="c-spokes" stroke="#6f7a82" stroke-width="1.3" stroke-linecap="round">
        <path d="M0 -4.4 V4.4 M-4.2 -1.4 L4.2 1.4 M-2.6 3.6 L2.6 -3.6" />
      </g>
      <circle r="1.4" fill="#2b2b2b" />
    </g>
    <path d="M${x - 12.4} -10 a12.4 12.4 0 0 1 24.8 0" fill="none" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round" />`;
}

// A Jeep facing right. The body bounces on its wheels; the wheels spin (scene.css).
function jeep(kind, [body, top, flag]) {
  const m = MODELS[kind];
  const [c0, c1] = m.cab;
  const [w1, w2] = m.windows;
  const glass = "#cfeaf3";

  const cargo = kind === "gladiator" ? `
      <ellipse cx="-27" cy="-30" rx="15" ry="2.3" fill="#f2c14e" transform="rotate(-7 -27 -30)" />
      <path d="M-38 -28.7 L-16 -31.4" stroke="#f0654a" stroke-width="1" />
      <rect x="-24" y="-32" width="9" height="7" rx="1" fill="#1b8a9c" /><rect x="-24" y="-32" width="9" height="2.2" rx="1" fill="#fdfaf0" />` : "";
  const spare = kind === "wrangler"
    ? `<rect x="${m.back - 5}" y="-31" width="5.4" height="18" rx="2.7" fill="#2b2b2b" /><rect x="${m.back - 2}" y="-24" width="2.4" height="4" fill="#c9ced2" />`
    : `<path d="M${c0 - 0.5} -26 V-12" stroke="rgba(0,0,0,0.25)" stroke-width="0.8" />`;

  return `
    <svg class="c-jeep" viewBox="-48 -60 96 64" aria-hidden="true">
      <ellipse cx="2" cy="1.2" rx="${(m.front - m.back) / 2 + 2}" ry="2" fill="rgba(120,90,40,0.28)" />
      <g class="c-spray" fill="#e2c88e">
        <circle cx="${m.rear - 9}" cy="-3" r="2.6" /><circle cx="${m.rear - 9}" cy="-3" r="2.6" /><circle cx="${m.rear - 9}" cy="-3" r="2.6" />
      </g>
      <g class="c-bob">
        <!-- flag on a whip -->
        <path d="M${c0 + 1} -42 L${c0 - 2} -58" stroke="#b9b9b9" stroke-width="0.8" />
        <path class="c-pennant" d="M${c0 - 2} -58 l10.5 3 l-9.9 3.4 Z" fill="${flag}" />
        ${cargo}
        <!-- hard top and windows -->
        <path d="M${c0} -25 V-41 Q${c0} -43.4 ${c0 + 2.4} -43.4 H${c1} L${m.pillar} -25 Z" fill="${top}" stroke="rgba(0,0,0,0.25)" stroke-width="0.6" />
        <rect x="${w1[0]}" y="-39.6" width="${w1[1] - w1[0]}" height="10.4" rx="1" fill="${glass}" />
        <path d="M${w2[0]} -39.6 H${w2[1]} L${w2[1] + 2.6} -29.2 H${w2[0]} Z" fill="${glass}" />
        <circle cx="${m.head}" cy="-34" r="3.1" fill="#f0c9a0" />
        <path d="M${m.head - 3.3} -34.6 a3.3 3.4 0 0 1 6.6 0 Z" fill="${flag}" />
        <path d="M${m.head + 0.4} -33.6 h3.2" stroke="#1c1c1c" stroke-width="1.3" stroke-linecap="round" />
        <path d="M${c1 - 0.4} -43.2 L${m.pillar - 0.2} -25.6" stroke="#2b2b2b" stroke-width="1.6" stroke-linecap="round" />
        <!-- body -->
        <path d="M${m.back} -26.4 H${m.front - 2} Q${m.front} -26.4 ${m.front} -24 V-12 H${m.back} Z" fill="${body}" />
        <path d="M${m.back} -17 H${m.front} V-12 H${m.back} Z" fill="rgba(0,0,0,0.12)" />
        <path d="M${w2[0] - 1} -26 V-13 M${m.pillar - 0.5} -26 V-13" stroke="rgba(0,0,0,0.28)" stroke-width="0.8" />
        <path d="M${w2[0] + 1.2} -22.6 h3.4" stroke="#2b2b2b" stroke-width="1.3" stroke-linecap="round" />
        <path d="M${m.pillar + 3} -23.4 H${m.front - 5}" stroke="rgba(0,0,0,0.2)" stroke-width="0.8" />
        ${spare}
        <circle cx="${m.front - 1.4}" cy="-21.6" r="1.9" fill="#fff3b0" stroke="rgba(0,0,0,0.3)" stroke-width="0.5" />
        <rect x="${m.back - 0.4}" y="-25" width="1.8" height="3.6" fill="#b3122f" />
        <rect x="${m.front - 1}" y="-15.6" width="4.6" height="3.8" rx="1" fill="#2b2b2b" />
        <rect x="${m.back - 3}" y="-15.6" width="4" height="3.8" rx="1" fill="#2b2b2b" />
        <rect x="${m.rear + 11}" y="-12.6" width="${m.lead - m.rear - 22}" height="2.6" rx="1" fill="#2b2b2b" />
      </g>
      ${wheel(m.rear)}${wheel(m.lead)}
    </svg>`;
}

/* ---------- Scene ---------- */

export function mountScene(container, goal) {
  container.innerHTML = `
    <section class="corolla" aria-label="Beach drive: each person's progress toward ${goal} miles">
      <div class="c-head">
        <h2>Cruise to the lighthouse</h2>
        <span>${goal} miles each</span>
      </div>
      <div class="c-view">
        <div class="c-sun"></div>
        <svg class="c-cloud one" viewBox="0 0 120 50" aria-hidden="true"><path d="M22 44 a16 16 0 0 1 2 -31 a22 22 0 0 1 41 -4 a18 18 0 0 1 31 9 a13.5 13.5 0 0 1 0 26 Z" /></svg>
        <svg class="c-cloud two" viewBox="0 0 120 50" aria-hidden="true"><path d="M22 44 a16 16 0 0 1 2 -31 a22 22 0 0 1 41 -4 a18 18 0 0 1 31 9 a13.5 13.5 0 0 1 0 26 Z" /></svg>
        ${PELICANS}
        <div class="c-ocean"><i class="c-swell"></i><i class="c-swell near"></i></div>
        <div class="c-beach"><i class="c-foam"></i></div>
        ${UMBRELLA}
        ${HERD}
        <svg class="c-dunes" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 34 Q 90 4 190 26 T 400 22 T 620 30 T 820 16 T 1000 28 V80 H0 Z" fill="#ecd9a6" />
          <path d="M0 52 Q 140 30 300 48 T 620 46 T 1000 50 V80 H0 Z" fill="#f3e3b8" />
        </svg>
        ${seaOats(14, 0)}${seaOats(29, -1.2)}${seaOats(53, -0.5)}${seaOats(70, -1.8)}${seaOats(84, -0.9)}
        ${HOUSE}${LIGHTHOUSE}
      </div>
      <div class="c-path">
        ${CRAB}
        <div class="c-rows"></div>
      </div>
    </section>`;

  const holder = container.querySelector(".c-rows");
  const rows = new Map(); // person id -> row element

  function update(total, people) {
    const seen = new Set();

    people.forEach((person, i) => {
      seen.add(person.id);
      let row = rows.get(person.id);
      if (!row) {
        row = document.createElement("div");
        row.className = "c-row";
        row.style.setProperty("--spin", `${(0.9 + (i % 4) * 0.09).toFixed(2)}s`);
        row.style.setProperty("--offset", `${(-(i * 0.23) % 1).toFixed(2)}s`);
        row.innerHTML = `
          <div class="c-rider">
            ${jeep(i % 2 ? "gladiator" : "wrangler", PAINT[i % PAINT.length])}
            <span class="c-label"><b>${escapeHtml(person.name)}</b> <i></i></span>
          </div>`;
        holder.appendChild(row);
        rows.set(person.id, row);
      }

      const pct = clamp((person.miles / goal) * 100, 0, 100);
      row.style.setProperty("--pct", pct.toFixed(2));
      row.classList.toggle("idle", person.miles <= 0);
      row.classList.toggle("done", person.miles >= goal);
      // near the lighthouse the label moves behind the Jeep so it stays on screen
      row.classList.toggle("flip", pct > 58);
      row.querySelector(".c-label i").textContent = formatMiles(person.miles);
    });

    for (const [id, row] of rows) {
      if (!seen.has(id)) { row.remove(); rows.delete(id); }
    }
  }

  return { update };
}
