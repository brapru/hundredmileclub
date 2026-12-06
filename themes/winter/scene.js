// January's scene: a cross-country ski race. Every person has their own lane and
// their own skier, who glides toward the finish flag as that person's miles add up.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

/* ---------- The night-sky panorama above the lanes ---------- */

function pine(x, y, s = 1) {
  return `
    <g transform="translate(${x},${y}) scale(${s})">
      <rect x="-2" y="-4" width="4" height="8" fill="#4a3424" />
      <path d="M0 -44 L11 -24 H-11 Z M0 -34 L14 -12 H-14 Z M0 -22 L17 0 H-17 Z" fill="#1d4a3a" />
      <path d="M0 -44 L5 -35 Q0 -38 -5 -35 Z M-9 -16 Q0 -22 9 -16 L6 -21 H-6 Z" fill="#eaf4ff" opacity="0.9" />
    </g>`;
}

function stars(count) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = (Math.random() * 1000).toFixed(0);
    const y = (Math.random() * 130).toFixed(0);
    const r = (Math.random() * 1.2 + 0.4).toFixed(1);
    out += `<circle class="w-star" cx="${x}" cy="${y}" r="${r}" fill="#fff" style="animation-delay:${(Math.random() * 3).toFixed(2)}s" />`;
  }
  return out;
}

const panorama = () => `
  <svg class="winter-sky" viewBox="0 0 1000 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="wSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1733" />
        <stop offset="0.6" stop-color="#1a3a5f" />
        <stop offset="1" stop-color="#2f6283" />
      </linearGradient>
      <linearGradient id="wAurora1" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#4be3a4" stop-opacity="0" />
        <stop offset="0.35" stop-color="#4be3a4" />
        <stop offset="0.7" stop-color="#57c8f2" />
        <stop offset="1" stop-color="#8f7bf0" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="wAurora2" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8f7bf0" stop-opacity="0" />
        <stop offset="0.5" stop-color="#66e0c0" />
        <stop offset="1" stop-color="#4be3a4" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="wSnow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="1" stop-color="#d5e6f6" />
      </linearGradient>
    </defs>

    <rect width="1000" height="260" fill="url(#wSky)" />
    ${stars(60)}

    <!-- northern lights -->
    <path class="w-aurora" d="M-60 104 C 140 34 300 118 500 66 S 850 24 1060 86 L1060 122 C 850 72 700 146 500 110 S 150 96 -60 146 Z"
      fill="url(#wAurora1)" />
    <path class="w-aurora slow" d="M-60 70 C 200 120 380 30 620 78 S 900 110 1060 50 L1060 78 C 900 136 640 100 600 104 S 200 150 -60 100 Z"
      fill="url(#wAurora2)" />

    <!-- mountains -->
    <path d="M0 190 L120 112 L205 160 L330 72 L450 172 L560 122 L680 186 L800 96 L900 166 L1000 122 V260 H0 Z" fill="#3a5c84" />
    <g fill="#eaf4ff">
      <path d="M330 72 L353 90 L341 95 L331 88 L319 97 L307 90 Z" />
      <path d="M800 96 L821 112 L810 117 L800 110 L789 118 L779 112 Z" />
      <path d="M120 112 L138 126 L128 131 L120 125 L111 132 L103 127 Z" />
      <path d="M560 122 L575 134 L567 138 L560 133 L552 139 L545 134 Z" />
    </g>
    <path d="M0 214 L90 176 L190 206 L300 168 L420 210 L1000 210 V260 H0 Z" fill="#2c4a6e" opacity="0.7" />

    <!-- snowy ground -->
    <path d="M0 216 Q 250 180 500 206 T 1000 198 V260 H0 Z" fill="url(#wSnow)" />

    ${pine(262, 212, 0.9)}${pine(290, 216, 1.15)}${pine(120, 214, 1)}${pine(726, 208, 1.1)}${pine(756, 212, 0.8)}${pine(900, 208, 1)}

    <!-- cabin with a lit window and a smoking chimney -->
    <g transform="translate(610,206)">
      <g class="w-smoke">
        <circle cx="34" cy="-50" r="5" />
        <circle cx="34" cy="-50" r="5" />
        <circle cx="34" cy="-50" r="5" />
      </g>
      <rect x="29" y="-50" width="10" height="16" fill="#6a4630" />
      <rect x="27.5" y="-52" width="13" height="4" rx="1.5" fill="#f4f9ff" />
      <rect x="0" y="-30" width="52" height="30" fill="#7a5236" />
      <path d="M0 -22 H52 M0 -14 H52 M0 -6 H52" stroke="#5e3d27" stroke-width="1.2" />
      <path d="M-7 -28 L26 -52 L59 -28 Z" fill="#5e3d27" />
      <path d="M-9 -27 L26 -55 L61 -27 L55 -27 L26 -48 L-3 -27 Z" fill="#f4f9ff" />
      <rect x="8" y="-22" width="14" height="12" rx="1.5" fill="#ffd66b" class="w-window" />
      <path d="M15 -22 V-10 M8 -16 H22" stroke="#7a5236" stroke-width="1.4" />
      <rect x="32" y="-20" width="11" height="20" rx="1.5" fill="#4a2f1e" />
    </g>

    <!-- snowman giving a wave -->
    <g transform="translate(395,214)">
      <circle cx="0" cy="-10" r="12" fill="#fff" stroke="#c9dcef" stroke-width="1" />
      <circle cx="0" cy="-27" r="8.5" fill="#fff" stroke="#c9dcef" stroke-width="1" />
      <rect x="-6" y="-41" width="12" height="8" fill="#22303f" />
      <rect x="-9" y="-34.5" width="18" height="2.5" rx="1" fill="#22303f" />
      <circle cx="-2.8" cy="-28.5" r="1" fill="#22303f" /><circle cx="2.8" cy="-28.5" r="1" fill="#22303f" />
      <path d="M0 -26.5 L7 -25 L0 -24 Z" fill="#f08a3c" />
      <path d="M-8 -20 Q0 -16 8 -20" stroke="#c62d32" stroke-width="3" fill="none" stroke-linecap="round" />
      <path d="M-10 -14 L-21 -22" stroke="#6a4630" stroke-width="1.6" stroke-linecap="round" />
      <g transform="translate(10,-14)">
        <path class="w-wave" d="M0 0 L10 -9 M7 -6.5 L7 -11 M7 -6.5 L12 -6" stroke="#6a4630" stroke-width="1.6" stroke-linecap="round" fill="none" />
      </g>
    </g>
  </svg>`;

/* ---------- One skier ---------- */

const OUTFITS = [
  { jacket: "#d6453d", hat: "#f2c14e" },
  { jacket: "#2f7fd1", hat: "#e85d75" },
  { jacket: "#2e9e6b", hat: "#f08a3c" },
  { jacket: "#8a5fd3", hat: "#5ad1c4" },
  { jacket: "#e58a2c", hat: "#3a6fd8" },
  { jacket: "#d94f8c", hat: "#8fd14f" },
  { jacket: "#1f9bb0", hat: "#f2c14e" },
  { jacket: "#b8453d", hat: "#7fb5ff" }
];

// Drawn facing right with the snow at y = 0. Legs and arms hang from a joint at
// their own 0,0 so the stride animation can rotate them (see theme.css).
function skier({ jacket, hat }) {
  const leg = (cls) => `
    <g transform="translate(0,-16)">
      <line class="w-leg ${cls}" x1="0" y1="0" x2="0" y2="15" stroke="#22344d" stroke-width="3.2" stroke-linecap="round" />
    </g>`;
  const ski = (cls) => `
    <path class="w-ski ${cls}" d="M-10 -0.4 H10 q3.4 0 4.6 -2.8" fill="none" stroke="#3b2a1e" stroke-width="1.7" stroke-linecap="round" />`;
  const arm = (cls) => `
    <g transform="translate(0.4,-12)">
      <g class="w-arm ${cls}">
        <line x1="0" y1="8" x2="-3.2" y2="27" stroke="#8fa3b8" stroke-width="1.1" stroke-linecap="round" />
        <line x1="0" y1="0" x2="0" y2="8" stroke="${jacket}" stroke-width="2.6" stroke-linecap="round" style="filter:brightness(0.8)" />
        <circle cx="0" cy="8.6" r="1.7" fill="${hat}" />
      </g>
    </g>`;

  return `
    <svg class="skier" viewBox="-20 -46 44 50" aria-hidden="true">
      <ellipse cx="1" cy="1.2" rx="14" ry="1.8" fill="rgba(40,70,110,0.18)" />
      ${ski("b")}${leg("b")}
      <g class="w-body">
        <g transform="translate(0,-16) rotate(12)">
          ${arm("b")}
          <path d="M-2.4 -13.6 q-6 0.4 -8 4.4" fill="none" stroke="${hat}" stroke-width="2.2" stroke-linecap="round" />
          <path d="M-3.8 0.6 L-3.1 -13 Q0.2 -15.6 3.5 -13 L4.2 0.6 Z" fill="${jacket}" />
          <circle cx="0.6" cy="-18.6" r="4.3" fill="#f0c9a0" />
          <path d="M-3.9 -19.4 a4.5 4.6 0 0 1 9 0 Z" fill="${hat}" />
          <path d="M-4.3 -19.4 H5.5" stroke="#fff" stroke-width="1.7" stroke-linecap="round" />
          <circle cx="0.6" cy="-24.8" r="1.8" fill="#fff" />
          ${arm("a")}
        </g>
      </g>
      ${leg("a")}${ski("a")}
    </svg>`;
}

const FLAG = `
  <svg viewBox="0 0 20 34" aria-hidden="true">
    <path d="M4 2 V33" stroke="#5b6b7d" stroke-width="2" stroke-linecap="round" />
    <path class="w-flag" d="M5 3 H18 L14 8 L18 13 H5 Z" fill="#d6453d" />
  </svg>`;

/* ---------- Scene ---------- */

export function mountScene(container, goal) {
  container.innerHTML = `
    <section class="ski-race" aria-label="Ski race: each person's progress toward ${goal} miles">
      ${panorama()}
      <div class="race-head">
        <h2>Ski to the finish</h2>
        <span>${goal} miles each</span>
      </div>
      <div class="lanes"></div>
    </section>`;

  const lanes = container.querySelector(".lanes");
  const rows = new Map(); // person id -> lane element

  function update(total, people) {
    const seen = new Set();

    people.forEach((person, i) => {
      seen.add(person.id);
      let row = rows.get(person.id);
      if (!row) {
        row = document.createElement("div");
        row.className = "lane";
        row.style.setProperty("--pace", `${(0.84 + (i % 5) * 0.06).toFixed(2)}s`);
        row.innerHTML = `
          <div class="lane-name">${escapeHtml(person.name)}</div>
          <div class="lane-miles"></div>
          <div class="lane-track">
            <div class="lane-trail"></div>
            <div class="lane-flag">${FLAG}</div>
            <div class="lane-skier">${skier(OUTFITS[i % OUTFITS.length])}</div>
          </div>`;
        lanes.appendChild(row);
        rows.set(person.id, row);
      }

      row.style.setProperty("--pct", clamp((person.miles / goal) * 100, 0, 100).toFixed(2));
      row.classList.toggle("done", person.miles >= goal);
      row.querySelector(".lane-miles").innerHTML =
        `<strong>${formatMiles(person.miles)}</strong> / ${goal} mi`;
    });

    for (const [id, row] of rows) {
      if (!seen.has(id)) { row.remove(); rows.delete(id); }
    }
  }

  return { update };
}
