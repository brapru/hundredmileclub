// May's scene: the Kentucky Derby. Every person has a horse and jockey in their
// own lane, galloping toward the finish line as their miles add up.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

/* ---------- Horses ---------- */

// [coat, mane and tail, jockey silks, jockey cap]
const ENTRIES = [
  ["#8a4b2a", "#2a1a12", "#d8334f", "#ffffff"], // bay, red silks
  ["#2e2a28", "#141210", "#f2c230", "#1d2b4f"], // black, gold silks
  ["#b5622e", "#7a3a16", "#2f6fd1", "#ffffff"], // chestnut, blue silks
  ["#b9b6b0", "#8b8882", "#2f9e6b", "#f2c230"], // grey, green silks
  ["#d9a55a", "#f3e6c8", "#8a4fd3", "#ffffff"], // palomino, purple silks
  ["#5e3520", "#1f120b", "#f07a2c", "#1d2b4f"], // dark bay, orange silks
  ["#e2dfda", "#bdbab4", "#e85d9a", "#1d2b4f"], // white, pink silks
  ["#7a4a2c", "#2a1a12", "#19a3b8", "#ffffff"]
];

// One leg: an upper and a lower part, each hanging from a joint at its own 0,0
// so the gallop animation can swing the leg and bend the knee (see scene.css).
function leg(x, y, cls, colour) {
  return `
    <g transform="translate(${x},${y})">
      <g class="h-up ${cls}">
        <path d="M0 0 V11" stroke="${colour}" stroke-width="4.8" stroke-linecap="round" />
        <g transform="translate(0,11)">
          <g class="h-low ${cls}">
            <path d="M0 0 V9.6" stroke="${colour}" stroke-width="3.3" stroke-linecap="round" />
            <path d="M-2 9.4 h4.2 v2.6 h-4.2 Z" fill="#241c18" />
          </g>
        </g>
      </g>
    </g>`;
}

// Drawn facing right, with the ground at y = 0.
function horse([coat, mane, silks, cap], number) {
  return `
    <svg class="horse" viewBox="-46 -60 96 64" aria-hidden="true">
      <ellipse cx="0" cy="1.6" rx="25" ry="2.2" fill="rgba(60,35,15,0.28)" />
      <g class="h-dust" fill="#e3c7a2">
        <circle cx="-24" cy="-2" r="3.2" /><circle cx="-24" cy="-2" r="3.2" />
      </g>
      <g class="h-rock">
        <g transform="translate(-19,-31)">
          <path class="h-tail" d="M0 0 q-14 -4 -19 9 q6 -6 17 -3 Z" fill="${mane}" />
        </g>
        <g style="filter:brightness(0.72)">
          ${leg(-12, -22, "hind far", coat)}${leg(14, -22, "front far", coat)}
        </g>
        <ellipse cx="0" cy="-27" rx="21" ry="9.6" fill="${coat}" />
        <path d="M10 -33 L23 -49 L31 -44 L19 -21 Z" fill="${coat}" />
        <path d="M22 -51 L37 -45.5 Q40.5 -43 38 -40.2 L28 -39.6 L20.5 -43.5 Z" fill="${coat}" />
        <path d="M23.4 -50.6 l1.2 -5.2 l2.9 4.2 Z" fill="${coat}" />
        <path d="M11 -34 L22.6 -49.6 L19.6 -51 L7 -36.6 Z" fill="${mane}" />
        <circle cx="30.4" cy="-46" r="0.95" fill="#16100c" />
        <circle cx="37.6" cy="-42.4" r="0.6" fill="#16100c" />
        <path d="M27.5 -40 L31 -47.8" stroke="#2a1a12" stroke-width="0.8" />
        <!-- reins -->
        <path d="M30 -41 L16.4 -38.4" stroke="#2a1a12" stroke-width="0.7" />

        <!-- saddle cloth and jockey -->
        <rect x="-7" y="-36" width="12" height="8.6" rx="1.2" fill="#fff" stroke="rgba(0,0,0,0.25)" stroke-width="0.5" />
        <text class="h-num" x="-1" y="-29.4" text-anchor="middle">${number}</text>
        <path d="M0.5 -36 L6.4 -29.6 L2.6 -27.2" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="2.4" cy="-26.8" r="1.5" fill="#241c18" />
        <ellipse cx="5.2" cy="-41.2" rx="7.4" ry="4.4" fill="${silks}" transform="rotate(-28 5.2 -41.2)" />
        <path d="M9.4 -42.6 L16.4 -38.4" stroke="${silks}" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="12.4" cy="-47.6" r="3.5" fill="#f0c9a0" />
        <path d="M8.6 -48 a3.9 4 0 0 1 7.8 0 Z" fill="${cap}" />
        <path d="M16 -48 h3.6" stroke="${cap}" stroke-width="1.5" stroke-linecap="round" />

        ${leg(-14, -21, "hind", coat)}${leg(11.5, -21, "front", coat)}

        <!-- the winner's garland of roses -->
        <g class="h-garland">
          <path d="M7 -37 Q 15 -30 14 -20" fill="none" stroke="#2f7d4f" stroke-width="5.4" stroke-linecap="round" />
          <g fill="#c8102e">
            <circle cx="7.4" cy="-36.6" r="2.4" /><circle cx="11" cy="-33" r="2.4" /><circle cx="13.4" cy="-28.6" r="2.4" />
            <circle cx="14" cy="-23.8" r="2.4" /><circle cx="13.6" cy="-19.6" r="2.2" />
          </g>
        </g>
      </g>
    </svg>`;
}

/* ---------- Churchill Downs backdrop ---------- */

function crowd() {
  const hats = ["#d8334f", "#f2c230", "#2f6fd1", "#e85d9a", "#ffffff", "#2f9e6b", "#f07a2c", "#8a4fd3", "#19a3b8"];
  let out = "";
  for (let row = 0; row < 2; row++) {
    for (let x = 192 + row * 5; x < 812; x += 10.5) {
      const hat = hats[Math.floor(Math.random() * hats.length)];
      const y = 150 + row * 9;
      const cheer = Math.random() < 0.4 ? ` class="d-fan" style="animation-delay:${(-Math.random() * 2).toFixed(2)}s"` : "";
      out += `<g${cheer}><circle cx="${x.toFixed(1)}" cy="${y}" r="3.1" fill="#e8bf9a" />` +
        `<ellipse cx="${x.toFixed(1)}" cy="${y - 2.8}" rx="5" ry="1.9" fill="${hat}" /></g>`;
    }
  }
  return out;
}

function roses() {
  let out = "";
  for (let x = 14; x < 1000; x += 26) {
    const y = 172 + ((x * 7) % 11);
    out += `<circle cx="${x}" cy="${y}" r="3.4" fill="#c8102e" /><circle cx="${x - 1}" cy="${y - 1}" r="1.2" fill="#f0627a" />`;
  }
  return out;
}

const spire = (x) => `
  <g transform="translate(${x},0)">
    <rect x="-15" y="46" width="30" height="26" fill="#f7f4ec" />
    <rect x="-17" y="43" width="34" height="5" fill="#dcd6c6" />
    <rect x="-4.5" y="52" width="9" height="13" rx="4.5" fill="#36485f" opacity="0.6" />
    <path d="M-16 44 L0 6 L16 44 Z" fill="#5d6b7a" />
    <path d="M0 6 L16 44 H5 Z" fill="#4a5664" />
    <path d="M0 6 V-8" stroke="#3b4652" stroke-width="1.6" />
    <path class="d-flag" d="M0.8 -8 H16 L11.5 -4 L16 0 H0.8 Z" fill="#c8102e" />
  </g>`;

const grandstand = () => `
  <svg class="d-stand" viewBox="0 0 1000 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="dSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7fc0ee" />
        <stop offset="1" stop-color="#e3f3fc" />
      </linearGradient>
    </defs>
    <rect width="1000" height="210" fill="url(#dSky)" />
    <g class="d-cloud" fill="#fff" opacity="0.9">
      <ellipse cx="0" cy="46" rx="44" ry="13" /><ellipse cx="-18" cy="37" rx="22" ry="14" /><ellipse cx="14" cy="33" rx="26" ry="18" />
    </g>
    <g class="d-cloud far" fill="#fff" opacity="0.75">
      <ellipse cx="0" cy="84" rx="32" ry="10" /><ellipse cx="-10" cy="77" rx="17" ry="11" /><ellipse cx="12" cy="74" rx="19" ry="13" />
    </g>

    <!-- grandstand with the twin spires -->
    ${spire(440)}${spire(560)}
    <path d="M168 94 L198 70 H802 L832 94 Z" fill="#2d6b4f" />
    <rect x="180" y="94" width="640" height="76" fill="#f7f4ec" />
    <rect x="180" y="102" width="640" height="11" fill="#36485f" opacity="0.5" />
    <rect x="180" y="122" width="640" height="11" fill="#36485f" opacity="0.5" />
    <path d="${Array.from({ length: 17 }, (_, i) => `M${180 + i * 40} 94 V142`).join(" ")}" stroke="#fff" stroke-width="3" />
    <rect x="180" y="140" width="640" height="30" fill="#e6e0d0" />
    ${crowd()}

    <!-- infield: grass, a hedge and roses -->
    <rect x="0" y="168" width="1000" height="42" fill="#5db36a" />
    <rect x="0" y="168" width="1000" height="18" rx="6" fill="#2f7d4f" />
    ${roses()}
  </svg>`;

/* ---------- Scene ---------- */

export function mountScene(container, goal) {
  container.innerHTML = `
    <section class="derby" aria-label="Horse race: each person's progress toward ${goal} miles">
      <div class="d-head">
        <h2>And they're off!</h2>
        <span>${goal} miles each</span>
      </div>
      ${grandstand()}
      <div class="d-rail"></div>
      <div class="d-track">
        <div class="d-finish"><i></i></div>
        <div class="d-lanes"></div>
      </div>
      <div class="d-rail"></div>
    </section>`;

  const lanes = container.querySelector(".d-lanes");
  const rows = new Map(); // person id -> lane element

  function update(total, people) {
    const seen = new Set();

    people.forEach((person, i) => {
      seen.add(person.id);
      let row = rows.get(person.id);
      if (!row) {
        const entry = ENTRIES[i % ENTRIES.length];
        row = document.createElement("div");
        row.className = "d-lane";
        row.style.setProperty("--gait", `${(0.5 + (i % 4) * 0.035).toFixed(3)}s`);
        row.style.setProperty("--offset", `${(-(i * 0.13) % 0.5).toFixed(2)}s`);
        row.innerHTML = `
          <div class="d-tag"><b style="background:${entry[2]}">${i + 1}</b><span>${escapeHtml(person.name)}</span></div>
          <div class="d-miles"></div>
          <div class="d-horse">${horse(entry, i + 1)}</div>`;
        lanes.appendChild(row);
        rows.set(person.id, row);
      }

      row.style.setProperty("--pct", clamp((person.miles / goal) * 100, 0, 100).toFixed(2));
      row.classList.toggle("idle", person.miles <= 0);
      row.classList.toggle("done", person.miles >= goal);
      row.querySelector(".d-miles").innerHTML =
        `<strong>${formatMiles(person.miles)}</strong> / ${goal} mi`;
    });

    for (const [id, row] of rows) {
      if (!seen.has(id)) { row.remove(); rows.delete(id); }
    }
  }

  return { update };
}
