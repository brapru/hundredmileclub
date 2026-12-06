// November's scene: the Turkey Trot. Everyone is a turkey in running shoes and
// a race bib, trotting down the road from the start arch to the finish line.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

/* ---------- Turkeys ---------- */

// each runner's colour: tail feathers, headband and shoes
const KIT = ["#e4572e", "#2f8fb5", "#e9a23b", "#5d9a4a", "#d95d8f", "#7a6fd6", "#19a3a8", "#c8402c"];

// Facing right, feet at y = 0. Each leg is two parts hanging from their own 0,0
// so the trot can swing the leg and bend the knee.
function turkey(colour, number) {
  const leg = (cls) => `
    <g transform="translate(1,-8)">
      <g class="t-thigh ${cls}">
        <path d="M0 0 V4" stroke="#e9a23b" stroke-width="2.2" stroke-linecap="round" />
        <g transform="translate(0,4)">
          <g class="t-shin ${cls}">
            <path d="M0 0 V3.4" stroke="#e9a23b" stroke-width="1.9" stroke-linecap="round" />
            <path d="M-2 2.6 H3.4 Q5.6 2.6 5.6 4.6 H-2 Z" fill="${colour}" />
            <path d="M-2.2 4.8 H5.8" stroke="#fff" stroke-width="1.2" stroke-linecap="round" />
          </g>
        </g>
      </g>
    </g>`;

  const feathers = [-96, -80, -64, -48, -32, -16, 0].map((a, i) =>
    `<ellipse cx="0" cy="-12.4" rx="3.7" ry="12" transform="rotate(${a})" fill="${["#b5561f", colour, "#e9a23b"][i % 3]}" stroke="rgba(60,30,10,0.25)" stroke-width="0.5" />`).join("");

  return `
    <svg class="t-turkey" viewBox="-26 -46 52 49" aria-hidden="true">
      <ellipse cx="1" cy="1.2" rx="12" ry="1.8" fill="rgba(40,30,20,0.3)" />
      <g class="t-dust" fill="#d9cdb8"><circle cx="-10" cy="-1.6" r="2.4" /><circle cx="-10" cy="-1.6" r="2.4" /></g>
      <g class="t-bounce">
        <g transform="translate(-6,-15)"><g class="t-fan">${feathers}</g></g>
        <g style="filter:brightness(0.8)">${leg("far")}</g>
        <ellipse cx="0" cy="-15" rx="11.4" ry="9.8" fill="#7a4a22" />
        <ellipse cx="5" cy="-13.4" rx="7" ry="7.8" fill="#8f5a2c" />
        <g transform="translate(8,-19)">
          <g class="t-neck">
            <path d="M-1 0 L4.4 -12.6" stroke="#8f5a2c" stroke-width="4.8" stroke-linecap="round" />
            <circle cx="4.8" cy="-14.4" r="4.7" fill="#9a6332" />
            <path d="M0.6 -16.6 Q 4.8 -19.6 9 -16.4" fill="none" stroke="${colour}" stroke-width="1.9" stroke-linecap="round" />
            <path d="M8.8 -15.6 L14 -13.8 L8.8 -12.2 Z" fill="#f2b134" />
            <ellipse class="t-wattle" cx="8.4" cy="-9.6" rx="1.7" ry="3.1" fill="#d8342c" />
            <circle cx="6.4" cy="-15" r="1.6" fill="#fff" /><circle cx="6.9" cy="-15" r="0.8" fill="#1c1c1c" />
          </g>
        </g>
        <ellipse class="t-wing" cx="-3" cy="-15.4" rx="6.6" ry="4.6" fill="#5e3717" />
        <!-- race bib -->
        <rect x="1.4" y="-18.4" width="9" height="7.4" rx="1" fill="#fff" stroke="rgba(0,0,0,0.25)" stroke-width="0.5" />
        <text class="t-bib" x="5.9" y="-12.6" text-anchor="middle">${number}</text>
        ${leg("near")}
      </g>
    </svg>`;
}

/* ---------- The course ---------- */

const LEAF_COLOURS = ["#d2601a", "#e9a23b", "#b3402c", "#c98a1c"];

function tree(x, y, r, c) {
  return `
    <g class="t-tree" style="animation-delay:${(-(x % 7) * 0.4).toFixed(1)}s">
      <rect x="${x - 3}" y="${y}" width="6" height="${128 - y}" fill="#6a4426" />
      <circle cx="${x}" cy="${y}" r="${r}" fill="${c}" />
      <circle cx="${x - r * 0.62}" cy="${y + r * 0.42}" r="${r * 0.66}" fill="${c}" />
      <circle cx="${x + r * 0.66}" cy="${y + r * 0.36}" r="${r * 0.7}" fill="${c}" />
      <circle cx="${x + r * 0.2}" cy="${y - r * 0.3}" r="${r * 0.55}" fill="rgba(255,255,255,0.14)" />
    </g>`;
}

function spectators() {
  const shirts = ["#e4572e", "#2f8fb5", "#e9a23b", "#5d9a4a", "#d95d8f", "#7a6fd6", "#f6f1e1", "#c8402c"];
  let out = "";
  for (let x = 96; x < 905; x += 21 + ((x * 5) % 9)) {
    const shirt = shirts[Math.floor(Math.random() * shirts.length)];
    const cheer = Math.random() < 0.55;
    out += `<g${cheer ? ` class="t-fan-cheer" style="animation-delay:${(-Math.random() * 1.4).toFixed(2)}s"` : ""}>` +
      `<rect x="${x - 5}" y="134" width="10" height="16" rx="4" fill="${shirt}" />` +
      (cheer ? `<path d="M${x - 4} 137 L${x - 8} 127 M${x + 4} 137 L${x + 8} 127" stroke="${shirt}" stroke-width="2.6" stroke-linecap="round" />` : "") +
      `<circle cx="${x}" cy="129" r="4.6" fill="#f0c9a0" /></g>`;
  }
  return out;
}

function bunting() {
  let out = `<path d="M0 22 Q 250 46 500 26 T 1000 24" fill="none" stroke="#6a4426" stroke-width="1.2" />`;
  const colours = ["#e4572e", "#e9a23b", "#5d9a4a", "#2f8fb5"];
  for (let i = 0; i < 34; i++) {
    const x = 14 + i * 29.6;
    const t = x / 1000;
    const y = 22 + Math.sin(t * Math.PI * 2) * 9 + (t < 0.5 ? 6 : -2) * Math.sin(t * Math.PI);
    out += `<path class="t-pennant" style="animation-delay:${(-(i % 5) * 0.2).toFixed(1)}s" d="M${x - 6} ${y.toFixed(1)} h12 l-6 12 Z" fill="${colours[i % 4]}" />`;
  }
  return out;
}

const course = () => `
  <svg class="t-park" viewBox="0 0 1000 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8ec9ea" /><stop offset="1" stop-color="#fbe6c2" />
      </linearGradient>
    </defs>
    <rect width="1000" height="170" fill="url(#tSky)" />
    <path d="M0 100 Q 180 60 380 92 T 760 80 T 1000 90 V170 H0 Z" fill="#d9b662" />
    <path d="M0 118 Q 260 92 520 112 T 1000 104 V170 H0 Z" fill="#b99a4a" />
    ${[[40, 70, 30], [130, 84, 24], [235, 66, 32], [330, 86, 22], [455, 72, 28], [560, 88, 22], [660, 68, 31], [770, 86, 23], [865, 70, 29], [965, 84, 25]]
      .map(([x, y, r], i) => tree(x, y, r, LEAF_COLOURS[i % 4])).join("")}
    ${bunting()}
    <rect x="0" y="128" width="1000" height="42" fill="#8fa55a" />
    ${spectators()}
    <!-- fence, hay bales and pumpkins along the road -->
    <path d="M0 150 H1000 M0 159 H1000" stroke="#f6f1e1" stroke-width="3" />
    <path d="${Array.from({ length: 34 }, (_, i) => `M${8 + i * 30} 144 V170`).join(" ")}" stroke="#f6f1e1" stroke-width="4" />
    ${[60, 400, 720].map((x) => `
      <rect x="${x}" y="150" width="34" height="20" rx="3" fill="#e2c15a" /><path d="M${x + 11} 150 V170 M${x + 23} 150 V170" stroke="#b9963a" stroke-width="2" />
      <ellipse cx="${x + 46}" cy="162" rx="10" ry="8" fill="#f07a14" /><path d="M${x + 46} 154 q0 -5 3 -6" fill="none" stroke="#5d9a4a" stroke-width="2.4" stroke-linecap="round" />`).join("")}
  </svg>`;

const arch = (cls, word, colour) => `
  <svg class="t-arch ${cls}" viewBox="0 0 150 86" aria-hidden="true">
    <path d="M8 86 V10 M142 86 V10" stroke="#6a4426" stroke-width="6" stroke-linecap="round" />
    <rect x="4" y="6" width="142" height="28" rx="5" fill="${colour}" stroke="#fff" stroke-width="2.4" />
    <text x="75" y="27.4" text-anchor="middle" font-size="20" fill="#fff" font-family="'Lilita One', 'Nunito', sans-serif" letter-spacing="2">${word}</text>
    <circle cx="8" cy="8" r="6" fill="#e9a23b" /><circle cx="142" cy="8" r="6" fill="#e9a23b" />
  </svg>`;

function leaves() {
  let out = "";
  for (let i = 0; i < 12; i++) {
    out += `<i class="t-leaf" style="left:${(Math.random() * 96 + 2).toFixed(1)}%;background:${LEAF_COLOURS[i % 4]};` +
      `animation-delay:${(-Math.random() * 9).toFixed(1)}s;animation-duration:${(7 + Math.random() * 5).toFixed(1)}s"></i>`;
  }
  return out;
}

/* ---------- Scene ---------- */

export function mountScene(container, goal) {
  const markers = [1, 2, 3, 4].map((k) =>
    `<span class="t-mile" style="--at:${k * 20}">${formatMiles((goal * k) / 5)} mi</span>`).join("");

  container.innerHTML = `
    <section class="trot" aria-label="Turkey Trot: each person's progress toward ${goal} miles">
      <div class="t-head">
        <h2>Trot to the finish</h2>
        <span>${goal} miles each</span>
      </div>
      <div class="t-course">
        ${course()}
        ${leaves()}
        ${arch("start", "START", "#5d9a4a")}${arch("finish", "FINISH", "#d2601a")}
      </div>
      <div class="t-road">
        ${markers}
        <div class="t-line"></div>
        <div class="t-rows"></div>
      </div>
    </section>`;

  const holder = container.querySelector(".t-rows");
  const rows = new Map(); // person id -> row element

  function update(total, people) {
    const seen = new Set();

    people.forEach((person, i) => {
      seen.add(person.id);
      let row = rows.get(person.id);
      if (!row) {
        row = document.createElement("div");
        row.className = "t-row";
        row.style.setProperty("--pace", `${(0.4 + (i % 4) * 0.04).toFixed(2)}s`);
        row.style.setProperty("--offset", `${(-(i * 0.13) % 0.5).toFixed(2)}s`);
        row.innerHTML = `
          <div class="t-runner">
            ${turkey(KIT[i % KIT.length], i + 1)}
            <span class="t-label"><b>${escapeHtml(person.name)}</b> <i></i></span>
          </div>`;
        holder.appendChild(row);
        rows.set(person.id, row);
      }

      const pct = clamp((person.miles / goal) * 100, 0, 100);
      row.style.setProperty("--pct", pct.toFixed(2));
      row.classList.toggle("idle", person.miles <= 0);
      row.classList.toggle("done", person.miles >= goal);
      // on the second half of the course the label trails behind the runner
      row.classList.toggle("flip", pct > 52);
      row.querySelector(".t-label i").textContent = formatMiles(person.miles);
    });

    for (const [id, row] of rows) {
      if (!seen.has(id)) { row.remove(); rows.delete(id); }
    }
  }

  return { update };
}
