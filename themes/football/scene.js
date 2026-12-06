// September's scene: football season. Everyone is a ball carrier driving down
// the field in their own lane; the far end zone is the month's goal.
// Uniforms use the colours of the family's teams (no logos).

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

/* ---------- Teams ---------- */

const TEAMS = [
  { name: "Ravens", jersey: "#241773", helmet: "#111111", pants: "#111111", trim: "#c9a227", number: "#ffffff" },
  { name: "Titans", jersey: "#0c2340", helmet: "#0c2340", pants: "#4b92db", trim: "#c8102e", number: "#ffffff" },
  { name: "Steelers", jersey: "#101820", helmet: "#101820", pants: "#ffb612", trim: "#ffb612", number: "#ffb612" },
  { name: "Dolphins", jersey: "#008e97", helmet: "#ffffff", pants: "#ffffff", trim: "#fc4c02", number: "#ffffff" }
];

const CROWD = ["#241773", "#9e7c0c", "#4b92db", "#0c2340", "#ffb612", "#101820", "#008e97", "#fc4c02", "#ffffff", "#c8102e"];

// A ball carrier running to the right, feet at y = 0. Each leg is a thigh and a
// shin hanging from its own 0,0 so the run cycle can swing and bend them.
function player(team, number) {
  const leg = (cls) => `
    <g transform="translate(-1,-19)">
      <g class="g-thigh ${cls}">
        <path d="M0 0 V9" stroke="${team.pants}" stroke-width="4.6" stroke-linecap="round" />
        <g transform="translate(0,9)">
          <g class="g-shin ${cls}">
            <path d="M0 0 V8.4" stroke="#f4f4f4" stroke-width="3" stroke-linecap="round" />
            <path d="M-1.2 8.6 H3.6" stroke="#1c1c1c" stroke-width="2.6" stroke-linecap="round" />
          </g>
        </g>
      </g>
    </g>`;

  return `
    <svg class="g-runner" viewBox="-18 -50 36 52" aria-hidden="true">
      <ellipse cx="0" cy="1" rx="10" ry="1.8" fill="rgba(0,0,0,0.3)" />
      <g class="g-bob">
        <g style="filter:brightness(0.78)">${leg("far")}</g>
        <g transform="rotate(13 -1 -19)">
          <g transform="translate(0,-33)"><path class="g-arm" d="M0 0 V9.4" stroke="${team.jersey}" stroke-width="3.4" stroke-linecap="round" /></g>
          <rect x="-5.6" y="-36" width="11" height="18" rx="4" fill="${team.jersey}" />
          <rect x="-6.8" y="-37.4" width="13.6" height="6.4" rx="3.2" fill="${team.jersey}" />
          <rect x="-5.6" y="-21" width="11" height="1.8" fill="${team.trim}" />
          <text class="g-num" x="-0.2" y="-23.8" text-anchor="middle" fill="${team.number}">${number}</text>
          <!-- helmet -->
          <circle cx="1" cy="-42.4" r="5.4" fill="${team.helmet}" stroke="rgba(255,255,255,0.25)" stroke-width="0.5" />
          <path d="M-3.6 -45 Q 1 -50.4 5.6 -45.4" fill="none" stroke="${team.trim}" stroke-width="1.5" stroke-linecap="round" />
          <rect x="3.4" y="-43.6" width="3" height="3" rx="0.8" fill="#f0c9a0" />
          <path d="M4.2 -40.2 H8.4 V-43.4 M4.6 -38.2 H8.4 V-40.2" fill="none" stroke="#c9ced2" stroke-width="0.9" stroke-linecap="round" />
          <!-- the ball, tucked away -->
          <path d="M1 -33 L4.6 -26.4" stroke="${team.jersey}" stroke-width="3.4" stroke-linecap="round" />
          <ellipse cx="6" cy="-25.6" rx="4.4" ry="2.7" fill="#8a4b1f" transform="rotate(-24 6 -25.6)" />
          <path d="M4.2 -24.9 L7.8 -26.5" stroke="#fff" stroke-width="0.8" stroke-linecap="round" />
        </g>
        ${leg("near")}
      </g>
    </svg>`;
}

/* ---------- Stadium ---------- */

function crowd() {
  let out = "";
  for (let row = 0; row < 8; row++) {
    const y = 72 + row * 9.4;
    for (let x = 14 + (row % 2) * 5.5; x < 990; x += 11) {
      const c = CROWD[Math.floor(Math.random() * CROWD.length)];
      const up = Math.random() < 0.3 ? ` class="g-fan" style="animation-delay:${(-Math.random() * 2).toFixed(2)}s"` : "";
      out += `<circle${up} cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.3" fill="${c}" />`;
    }
  }
  return out;
}

const tower = (x) => `
  <g transform="translate(${x},0)">
    <path d="M0 70 V16" stroke="#6b7682" stroke-width="4" />
    <rect x="-24" y="4" width="48" height="16" rx="3" fill="#39424e" />
    <g class="g-lamps" fill="#fff8d6">
      <circle cx="-16" cy="9" r="2.6" /><circle cx="-5.4" cy="9" r="2.6" /><circle cx="5.4" cy="9" r="2.6" /><circle cx="16" cy="9" r="2.6" />
      <circle cx="-16" cy="15.4" r="2.6" /><circle cx="-5.4" cy="15.4" r="2.6" /><circle cx="5.4" cy="15.4" r="2.6" /><circle cx="16" cy="15.4" r="2.6" />
    </g>
    <circle class="g-halo" cx="0" cy="12" r="34" fill="rgba(255,248,214,0.22)" />
  </g>`;

const stadium = () => `
  <svg class="g-stands" viewBox="0 0 1000 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3f7fc4" /><stop offset="1" stop-color="#bfe0f5" />
      </linearGradient>
    </defs>
    <rect width="1000" height="170" fill="url(#gSky)" />
    ${tower(150)}${tower(850)}
    <path d="M0 170 V72 L70 60 H930 L1000 72 V170 Z" fill="#3d4753" />
    <path d="M0 108 H1000" stroke="#2a323b" stroke-width="5" />
    ${crowd()}
    <!-- the wall in front, with boards in the teams' colours -->
    <rect x="0" y="148" width="1000" height="22" fill="#1f2933" />
    <g>
      ${[["#241773", "#c9a227"], ["#0c2340", "#4b92db"], ["#101820", "#ffb612"], ["#008e97", "#fc4c02"]].map(([a, b], i) =>
        [0, 1].map((k) => `<rect x="${12 + (i + k * 4) * 124}" y="152" width="112" height="14" rx="2" fill="${a}" /><rect x="${12 + (i + k * 4) * 124}" y="162.6" width="112" height="3.4" fill="${b}" />`).join("")).join("")}
    </g>
  </svg>`;

const goalpost = (cls) => `
  <svg class="g-post ${cls}" viewBox="0 0 60 90" aria-hidden="true">
    <path d="M30 90 V52 M8 52 H52 M8 52 V6 M52 52 V6" fill="none" stroke="#ffd21f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    <path class="g-ribbon" d="M8 6 l12 2 l-12 3 Z" fill="#fc4c02" /><path class="g-ribbon" d="M52 6 l12 2 l-12 3 Z" fill="#fc4c02" />
  </svg>`;

const BLIMP = `
  <svg class="g-blimp" viewBox="0 0 120 50" aria-hidden="true">
    <path d="M100 25 L118 10 V40 Z" fill="#8f99a3" />
    <ellipse cx="56" cy="25" rx="52" ry="18" fill="#d5dbe1" />
    <path d="M6 25 Q 56 44 108 25 Q 56 52 6 25 Z" fill="#b6bfc8" />
    <rect x="44" y="41" width="22" height="7" rx="3" fill="#39424e" />
    <text x="56" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#b5561f" font-family="Nunito, sans-serif" letter-spacing="1">GIDDY UP</text>
  </svg>`;

function flashes() {
  let out = "";
  for (let i = 0; i < 16; i++) {
    out += `<i class="g-flash" style="left:${(3 + Math.random() * 94).toFixed(1)}%;top:${(46 + Math.random() * 38).toFixed(1)}%;` +
      `animation-delay:${(-Math.random() * 5).toFixed(2)}s;animation-duration:${(3.5 + Math.random() * 3).toFixed(1)}s"></i>`;
  }
  return out;
}

/* ---------- Scene ---------- */

export function mountScene(container, goal) {
  const yards = [10, 20, 30, 40, 50, 40, 30, 20, 10].map((n, i) => `<span style="left:${(i + 1) * 10}%">${n}</span>`).join("");

  container.innerHTML = `
    <section class="gridiron" aria-label="Football field: each person's progress toward ${goal} miles">
      <div class="g-head">
        <h2>Drive to the end zone</h2>
        <span>${goal} miles each</span>
      </div>
      <div class="g-stadium">
        ${stadium()}
        ${BLIMP}
        ${flashes()}
        <div class="g-board"><small>Team total</small><b></b><small>miles</small></div>
        ${goalpost("home")}${goalpost("away")}
      </div>
      <div class="g-field">
        <div class="g-turf"><div class="g-yards top">${yards}</div><div class="g-yards">${yards}</div></div>
        <div class="g-zone home"></div>
        <div class="g-zone away"><span>Touchdown</span></div>
        <div class="g-rows"></div>
      </div>
    </section>`;

  const holder = container.querySelector(".g-rows");
  const board = container.querySelector(".g-board b");
  const rows = new Map(); // person id -> row element

  function update(total, people) {
    const seen = new Set();
    board.textContent = formatMiles(total);

    people.forEach((person, i) => {
      seen.add(person.id);
      let row = rows.get(person.id);
      if (!row) {
        const team = TEAMS[i % TEAMS.length];
        row = document.createElement("div");
        row.className = "g-row";
        row.style.setProperty("--pace", `${(0.46 + (i % 4) * 0.035).toFixed(3)}s`);
        row.style.setProperty("--offset", `${(-(i * 0.11) % 0.5).toFixed(2)}s`);
        row.innerHTML = `
          <div class="g-player" title="${team.name} colours">
            ${player(team, i + 1)}
            <span class="g-label"><b>${escapeHtml(person.name)}</b> <i></i></span>
          </div>`;
        holder.appendChild(row);
        rows.set(person.id, row);
      }

      const pct = clamp((person.miles / goal) * 100, 0, 100);
      row.style.setProperty("--pct", pct.toFixed(2));
      row.classList.toggle("idle", person.miles <= 0);
      row.classList.toggle("done", person.miles >= goal);
      // past midfield the label moves behind the runner so it stays on the field
      row.classList.toggle("flip", pct > 52);
      row.querySelector(".g-label i").textContent = formatMiles(person.miles);
    });

    for (const [id, row] of rows) {
      if (!seen.has(id)) { row.remove(); rows.delete(id); }
    }
  }

  return { update };
}
