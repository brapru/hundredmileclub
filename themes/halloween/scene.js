// October's scene: Halloween night. Everyone flies across the moonlit sky
// (witches, ghosts, bats and broom-riding cats) to the haunted house on the hill.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

/* ---------- Flyers ---------- */

const ACCENTS = ["#ff8a1f", "#b06cf0", "#7ed957", "#ff5fa2", "#3fd0c9", "#ffd23f", "#ff5a4f", "#8fb4ff"];

const broom = `
  <path d="M-14 7.4 L21 3.6" stroke="#a9763f" stroke-width="2" stroke-linecap="round" />
  <path class="h-bristle" d="M-13 7.2 L-25 2.6 L-24 6.4 L-26.4 8.6 L-23.6 10 L-25 13.4 Z" fill="#e0b45c" />
  <path d="M-15.4 4.6 V10.2" stroke="#7a4f24" stroke-width="2" stroke-linecap="round" />`;

// All drawn facing right in the same -28 -26 56 44 box.
const FLYERS = [
  // a witch on her broom
  (c) => `
    <g transform="translate(-7,-6)"><path class="h-cape" d="M0 0 Q -12 2 -17 11 Q -9 8 -1 10 Z" fill="#3a1f5c" /></g>
    ${broom}
    <path d="M-8 6 L-4 -8 Q 0 -11 4 -8 L8 5 Z" fill="#241238" />
    <path d="M3 4.6 L10 9 L10.4 13" fill="none" stroke="#241238" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M9 13.4 h4.4" stroke="#111" stroke-width="2.4" stroke-linecap="round" />
    <path d="M2 -5 L12 2" stroke="#241238" stroke-width="2.8" stroke-linecap="round" />
    <circle cx="1.6" cy="-12.4" r="4.6" fill="#8fd16a" />
    <path d="M5.6 -12 l3 1.2 l-2.8 0.9 Z" fill="#8fd16a" />
    <circle cx="3.4" cy="-13.2" r="0.8" fill="#16210f" />
    <path d="M-2.6 -11 q-3 4 -1.6 8" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" />
    <path d="M-7.6 -15 H10.4 L4 -17 L-0.6 -27 L-3.4 -17 Z" fill="#17101f" />
    <path d="M-3.2 -17.6 H3.8 L3.2 -19.8 H-2.6 Z" fill="${c}" />`,
  // a ghost
  (c) => `
    <g class="h-wisp">
      <path d="M-11 -4 Q -11 -20 2 -20 Q 14 -20 14 -6 Q 14 4 6 8 Q -2 12 -12 10 Q -20 10 -25 14 Q -23 6 -15 3 Q -11 1 -11 -4 Z" fill="#f4f1ff" />
      <path d="M-11 -4 Q -11 -20 2 -20 Q 6 -20 9 -18 Q -4 -16 -5 -2 Q -6 6 -15 3 Q -11 1 -11 -4 Z" fill="#fff" />
      <ellipse cx="4.6" cy="-10" rx="1.7" ry="2.4" fill="#22183a" /><ellipse cx="10" cy="-10" rx="1.7" ry="2.4" fill="#22183a" />
      <ellipse cx="7.4" cy="-4.4" rx="2" ry="2.6" fill="#22183a" />
      <path d="M13 -2 q5 -1 6 3" fill="none" stroke="#f4f1ff" stroke-width="3" stroke-linecap="round" />
      <path d="M0 2.6 l3.6 -2.4 v4.8 Z M7.2 2.6 l-3.6 -2.4 v4.8 Z" fill="${c}" />
    </g>`,
  // a bat
  (c) => `
    <g class="h-wing"><path d="M-3 -4 Q -14 -20 -26 -9 Q -21 -9 -19 -4 Q -15 -8 -12 -2 Q -8 -5 -4 2 Z" fill="#4a2f73" /></g>
    <g class="h-wing r"><path d="M5 -4 Q 16 -20 28 -9 Q 23 -9 21 -4 Q 17 -8 14 -2 Q 10 -5 6 2 Z" fill="#4a2f73" /></g>
    <ellipse cx="1" cy="0" rx="7" ry="8.6" fill="#2a1845" />
    <path d="M-4.6 -6 L-5.4 -14 L-0.6 -8.4 Z M6.6 -6 L7.4 -14 L2.6 -8.4 Z" fill="#2a1845" />
    <circle cx="-1.6" cy="-2.4" r="1.9" fill="${c}" /><circle cx="3.8" cy="-2.4" r="1.9" fill="${c}" />
    <circle cx="-1.2" cy="-2.4" r="0.8" fill="#17101f" /><circle cx="4.2" cy="-2.4" r="0.8" fill="#17101f" />
    <path d="M-0.6 3 l1 2.4 l1 -2.4 M2 3 l1 2.4 l1 -2.4" fill="#fff" />`,
  // a black cat who has borrowed a broom
  (c) => `
    ${broom}
    <g transform="translate(-6,4)"><path class="h-tail" d="M0 0 Q -9 -3 -8 -14" fill="none" stroke="#17101f" stroke-width="3" stroke-linecap="round" /></g>
    <path d="M-8 6.4 Q -9 -8 1 -8 Q 9 -8 9 5.6 Z" fill="#17101f" />
    <circle cx="6.4" cy="-10.6" r="6.2" fill="#17101f" />
    <path d="M1.4 -13.4 L2 -20.6 L6.4 -15.6 Z M8 -16 L12.6 -19.6 L12 -12.6 Z" fill="#17101f" />
    <ellipse cx="5" cy="-11" rx="1.4" ry="1.9" fill="#d8f25a" /><ellipse cx="10" cy="-11" rx="1.4" ry="1.9" fill="#d8f25a" />
    <path d="M7.4 -8.2 l1 1 l1 -1" fill="none" stroke="#ff8fb0" stroke-width="0.9" stroke-linecap="round" />
    <path d="M1 -5.6 Q 6 -3 11 -5.4" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" />
    <path d="M5 5.4 L9 4.6 M-2 6 L2 5.4" stroke="#17101f" stroke-width="3.4" stroke-linecap="round" />`
];

const flyer = (i) => `
  <svg class="h-flyer" viewBox="-28 -28 58 46" aria-hidden="true">
    <g class="h-hover">${FLYERS[i % FLYERS.length](ACCENTS[i % ACCENTS.length])}</g>
  </svg>`;

/* ---------- Scenery ---------- */

const HOUSE = `
  <svg class="h-house" viewBox="0 0 130 240" aria-hidden="true">
    <g fill="#150c26">
      <path d="M14 240 V132 L8 132 L60 96 L72 104 V56 L66 56 L92 4 L118 56 L112 56 V240 Z" />
      <rect x="26" y="96" width="9" height="24" transform="rotate(-6 30 108)" />
      <path d="M0 240 V214 h4 v-8 l3 -6 l3 6 v8 h10 v26 Z" />
    </g>
    <path d="M92 4 V-8" stroke="#150c26" stroke-width="2" />
    <path class="h-vane" d="M92 -8 h12 l-4 3 l4 3 h-12 Z" fill="#150c26" />
    <g class="h-lit" fill="#ffc94a">
      <path d="M84 70 Q92 58 100 70 V88 H84 Z" />
      <rect x="26" y="150" width="15" height="20" /><rect x="52" y="150" width="15" height="20" />
      <rect x="84" y="120" width="16" height="22" /><rect x="84" y="166" width="16" height="22" />
    </g>
    <g stroke="#150c26" stroke-width="2">
      <path d="M92 60 V88 M84 78 H100 M33.5 150 V170 M26 160 H41 M59.5 150 V170 M52 160 H67 M92 120 V142 M84 131 H100 M92 166 V188 M84 177 H100" />
    </g>
    <path d="M38 240 V206 Q47 194 56 206 V240 Z" fill="#ff8a1f" opacity="0.85" />
    <path d="M38 240 V206 Q47 194 56 206 V240 Z M47 198 V240" fill="none" stroke="#150c26" stroke-width="2" />
  </svg>`;

const pumpkin = (left, size, delay) => `
  <svg class="h-pumpkin" style="left:${left}%;width:${size}px" viewBox="0 0 40 36" aria-hidden="true">
    <ellipse class="h-candle" style="animation-delay:${delay}s" cx="20" cy="22" rx="20" ry="13" fill="rgba(255,160,40,0.35)" />
    <path d="M20 9 q-1 -6 4 -8" fill="none" stroke="#4d7a2a" stroke-width="3" stroke-linecap="round" />
    <ellipse cx="20" cy="22" rx="17" ry="13" fill="#f07a14" />
    <path d="M12 10.6 Q 6 22 12 33.4 M28 10.6 Q 34 22 28 33.4 M20 9 V35" fill="none" stroke="#c95f0a" stroke-width="1.4" />
    <g class="h-candle" style="animation-delay:${delay}s" fill="#ffe26a">
      <path d="M10 19 l5 -5 l2 5 Z M30 19 l-5 -5 l-2 5 Z M18.4 22 h3.2 l-1.6 3 Z" />
      <path d="M9 25 q11 9 22 0 l-3 0.4 l-2 2.6 l-3 -2 l-3 2.4 l-3 -2.4 l-3 2 l-2 -2.6 Z" />
    </g>
  </svg>`;

const stone = (left, size, tilt) => `
  <svg class="h-stone" style="left:${left}%;width:${size}px;rotate:${tilt}deg" viewBox="0 0 30 36" aria-hidden="true">
    <path d="M3 36 V13 Q3 2 15 2 Q27 2 27 13 V36 Z" fill="#4b4466" />
    <path d="M15 9 V22 M10 13.6 H20" stroke="#2a2440" stroke-width="2.4" stroke-linecap="round" />
  </svg>`;

const TREE = `
  <svg class="h-tree" viewBox="0 0 90 130" aria-hidden="true">
    <path d="M40 130 Q 46 96 42 74 Q 30 62 10 60 M42 74 Q 44 50 30 30 M36 40 Q 26 34 20 20 M42 74 Q 56 60 80 54 M62 62 Q 66 48 62 36 M43 90 Q 56 84 66 86"
      fill="none" stroke="#150c26" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M36 130 Q 44 100 40 78 L46 78 Q 52 100 50 130 Z" fill="#150c26" />
    <!-- an owl keeping watch -->
    <ellipse cx="66" cy="78" rx="7" ry="8.6" fill="#2a1845" />
    <g class="h-blink" fill="#ffd23f"><circle cx="63.4" cy="75.4" r="2.2" /><circle cx="68.8" cy="75.4" r="2.2" /></g>
    <path d="M66 77.6 l-1.2 2 h2.4 Z" fill="#ff8a1f" />
  </svg>`;

const SPIDER = `
  <div class="h-spider">
    <svg viewBox="0 0 24 20" aria-hidden="true">
      <g fill="none" stroke="#150c26" stroke-width="1.4" stroke-linecap="round">
        <path d="M8 9 L2 5 M8 11 L1 11 M8 13 L2 17 M16 9 L22 5 M16 11 L23 11 M16 13 L22 17" />
      </g>
      <ellipse cx="12" cy="11" rx="5.6" ry="6.4" fill="#150c26" />
      <circle cx="10" cy="9" r="1.1" fill="#ff5a4f" /><circle cx="14" cy="9" r="1.1" fill="#ff5a4f" />
    </svg>
  </div>`;

const FLOCK = `
  <svg class="h-flock" viewBox="0 0 90 40" aria-hidden="true">
    <g fill="#150c26">
      <path class="h-flap" d="M12 14 q-6 -8 -12 -2 q5 0 6 5 q3 -3 6 0 q3 -3 6 0 q1 -5 6 -5 q-6 -6 -12 2 Z" />
      <path class="h-flap b" d="M48 28 q-6 -8 -12 -2 q5 0 6 5 q3 -3 6 0 q3 -3 6 0 q1 -5 6 -5 q-6 -6 -12 2 Z" />
      <path class="h-flap" d="M74 10 q-5 -7 -10 -2 q4 0 5 4 q2.5 -2.5 5 0 q2.5 -2.5 5 0 q1 -4 5 -4 q-5 -5 -10 2 Z" />
    </g>
  </svg>`;

function stars() {
  let out = "";
  for (let i = 0; i < 40; i++) {
    out += `<i class="h-star" style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 78).toFixed(1)}%;` +
      `animation-delay:${(-Math.random() * 4).toFixed(1)}s"></i>`;
  }
  return out;
}

/* ---------- Scene ---------- */

export function mountScene(container, goal) {
  container.innerHTML = `
    <section class="haunt" aria-label="Halloween night: each person's progress toward ${goal} miles">
      <div class="h-head">
        <h2>Fly to the haunted house</h2>
        <span>${goal} miles each</span>
      </div>
      <div class="h-night">
        ${stars()}
        <div class="h-moon"></div>
        <i class="h-cloud"></i><i class="h-cloud b"></i>
        ${FLOCK}
        ${SPIDER}
        <svg class="h-hill" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 52 Q 200 20 420 44 T 800 30 T 1000 22 V100 H0 Z" fill="#1d1233" />
          <path d="M0 76 Q 260 50 540 70 T 1000 60 V100 H0 Z" fill="#150c26" />
        </svg>
        ${TREE}${HOUSE}
        ${stone(22, 22, -6)}${stone(29, 17, 5)}${stone(55, 20, 4)}
        ${pumpkin(37, 30, 0)}${pumpkin(44, 21, -0.7)}${pumpkin(66, 26, -1.3)}
        <i class="h-fog"></i>
        <div class="h-rows"></div>
      </div>
    </section>`;

  const holder = container.querySelector(".h-rows");
  const rows = new Map(); // person id -> row element

  function update(total, people) {
    const seen = new Set();

    people.forEach((person, i) => {
      seen.add(person.id);
      let row = rows.get(person.id);
      if (!row) {
        row = document.createElement("div");
        row.className = "h-row";
        row.style.setProperty("--float", `${(1.5 + (i % 4) * 0.22).toFixed(2)}s`);
        row.style.setProperty("--offset", `${(-(i * 0.41) % 1.6).toFixed(2)}s`);
        row.style.setProperty("--accent", ACCENTS[i % ACCENTS.length]);
        row.innerHTML = `
          <div class="h-fly">
            ${flyer(i)}
            <span class="h-label"><b>${escapeHtml(person.name)}</b> <i></i></span>
          </div>`;
        holder.appendChild(row);
        rows.set(person.id, row);
      }

      const pct = clamp((person.miles / goal) * 100, 0, 100);
      row.style.setProperty("--pct", pct.toFixed(2));
      row.classList.toggle("idle", person.miles <= 0);
      row.classList.toggle("done", person.miles >= goal);
      // close to the house the label moves behind the flyer so it stays readable
      row.classList.toggle("flip", pct > 52);
      row.querySelector(".h-label i").textContent = formatMiles(person.miles);
    });

    for (const [id, row] of rows) {
      if (!seen.has(id)) { row.remove(); rows.delete(id); }
    }
  }

  return { update };
}
