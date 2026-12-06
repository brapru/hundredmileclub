// July's scene: fireworks on the Fourth. Everyone has a rocket climbing into the
// night sky as their miles add up; reach the goal and it bursts into a firework.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

// [rocket body, nose and fins, firework colour]
const ROCKETS = [
  ["#ffffff", "#e0303f", "#ff5a6a"],
  ["#2f6fe0", "#ffffff", "#7fb2ff"],
  ["#e0303f", "#2f6fe0", "#ffd75e"],
  ["#ffffff", "#2f6fe0", "#ffffff"],
  ["#2f6fe0", "#e0303f", "#ff5a6a"],
  ["#e0303f", "#ffffff", "#7fb2ff"],
  ["#ffffff", "#e0303f", "#ffd75e"],
  ["#2f6fe0", "#ffffff", "#ffffff"]
];

function rocket([body, trim]) {
  return `
    <svg class="fw-rocket" viewBox="0 0 24 64" aria-hidden="true">
      <path d="M12 30 V62" stroke="#b08a5a" stroke-width="1.6" stroke-linecap="round" />
      <g class="fw-flame">
        <path d="M7.4 36 Q12 60 16.6 36 Z" fill="#ff9d2e" />
        <path d="M9.6 36 Q12 50 14.4 36 Z" fill="#fff0a8" />
      </g>
      <path d="M6 30 L1.6 38 L6 35.6 Z M18 30 L22.4 38 L18 35.6 Z" fill="${trim}" />
      <rect x="6" y="12" width="12" height="24.4" rx="1.4" fill="${body}" />
      <rect x="6" y="20" width="12" height="3.4" fill="${trim}" /><rect x="6" y="27" width="12" height="3.4" fill="${trim}" />
      <path d="M5 12.6 Q12 -7 19 12.6 Z" fill="${trim}" />
      <path d="M12 13.4 l0.9 1.9 l2.1 0.3 l-1.5 1.5 l0.4 2.1 l-1.9 -1 l-1.9 1 l0.4 -2.1 l-1.5 -1.5 l2.1 -0.3 Z" fill="#ffd75e" />
    </svg>`;
}

// A burst: long and short rays with a dot on the end of each long one.
function burst(colour, cls = "") {
  let rays = "";
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const long = i % 2 === 0;
    const r0 = 13, r1 = long ? 44 : 31;
    const p = (r) => `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`;
    rays += `<path d="M${p(r0)} L${p(r1)}" />`;
    if (long) rays += `<circle cx="${p(48).split(" ")[0]}" cy="${p(48).split(" ")[1]}" r="1.8" fill="${colour}" stroke="none" />`;
  }
  return `
    <svg class="fw-burst ${cls}" viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke="${colour}" stroke-width="2.6" stroke-linecap="round">${rays}</g>
    </svg>`;
}

function stars() {
  let out = "";
  for (let i = 0; i < 46; i++) {
    const x = (Math.random() * 100).toFixed(1), y = (Math.random() * 62).toFixed(1);
    const s = (1 + Math.random() * 1.6).toFixed(1);
    out += `<i class="fw-star" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${(-Math.random() * 4).toFixed(1)}s"></i>`;
  }
  return out;
}

// The show going on in the distance, behind everyone's rockets.
const DISTANT = [
  ["#ff5a6a", 12, 30, 92, 0], ["#7fb2ff", 78, 22, 120, -2.1], ["#ffd75e", 44, 40, 78, -3.6],
  ["#ffffff", 90, 46, 70, -5.2], ["#ff5a6a", 60, 16, 84, -6.4], ["#7fb2ff", 26, 52, 64, -1.2]
].map(([c, x, y, size, delay]) =>
  `<div class="fw-far" style="left:${x}%;top:${y}%;width:${size}px;animation-delay:${delay}s">${burst(c)}</div>`).join("");

// The hill everyone is watching from: trees, a family on a blanket and Old Glory.
const HILL = `
  <svg class="fw-hill" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 62 Q 180 20 380 46 T 760 40 T 1000 56 V120 H0 Z" fill="#0c1a36" />
    <path d="M0 84 Q 250 56 520 76 T 1000 72 V120 H0 Z" fill="#081226" />
  </svg>
  <svg class="fw-flagpole" viewBox="0 0 70 110" aria-hidden="true">
    <path d="M6 4 V110" stroke="#c9ced6" stroke-width="2.4" stroke-linecap="round" />
    <circle cx="6" cy="3.4" r="2.6" fill="#ffd75e" />
    <g class="fw-flag">
      <rect x="7" y="8" width="52" height="30" fill="#ffffff" />
      <path d="M7 10.1 H59 M7 14.7 H59 M7 19.3 H59 M7 23.9 H59 M7 28.5 H59 M7 33.1 H59 M7 37 H59" stroke="#d8303f" stroke-width="2.3" />
      <rect x="7" y="8" width="22" height="16.2" fill="#24408e" />
      <g fill="#fff">
        <circle cx="11" cy="11.4" r="0.9" /><circle cx="16" cy="11.4" r="0.9" /><circle cx="21" cy="11.4" r="0.9" /><circle cx="26" cy="11.4" r="0.9" />
        <circle cx="13.5" cy="14.4" r="0.9" /><circle cx="18.5" cy="14.4" r="0.9" /><circle cx="23.5" cy="14.4" r="0.9" />
        <circle cx="11" cy="17.4" r="0.9" /><circle cx="16" cy="17.4" r="0.9" /><circle cx="21" cy="17.4" r="0.9" /><circle cx="26" cy="17.4" r="0.9" />
        <circle cx="13.5" cy="20.6" r="0.9" /><circle cx="18.5" cy="20.6" r="0.9" /><circle cx="23.5" cy="20.6" r="0.9" />
      </g>
    </g>
  </svg>
  <svg class="fw-family" viewBox="0 0 120 50" aria-hidden="true">
    <g fill="#050c1c">
      <path d="M0 50 Q 60 38 120 50 Z" />
      <circle cx="30" cy="20" r="6" /><path d="M21 48 Q 22 27 30 27 Q 38 27 39 48 Z" />
      <circle cx="52" cy="24" r="5.4" /><path d="M44 48 Q 45 30 52 30 Q 59 30 60 48 Z" />
      <circle cx="72" cy="31" r="4.4" /><path d="M65.6 48 Q 66 36 72 36 Q 78 36 78.4 48 Z" />
      <circle cx="90" cy="33" r="4" /><path d="M84 48 Q 85 38 90 38 Q 95 38 96 48 Z" />
    </g>
    <!-- a sparkler held up by the smallest one -->
    <path d="M94 40 L103 24" stroke="#050c1c" stroke-width="1.6" stroke-linecap="round" />
    <g class="fw-sparkler" stroke="#ffe9a0" stroke-width="1.2" stroke-linecap="round">
      <path d="M103 24 v-6 M103 24 v6 M103 24 h-6 M103 24 h6 M103 24 l-4.2 -4.2 M103 24 l4.2 4.2 M103 24 l-4.2 4.2 M103 24 l4.2 -4.2" />
    </g>
  </svg>`;

export function mountScene(container, goal) {
  container.innerHTML = `
    <section class="fourth" aria-label="Fireworks: each person's progress toward ${goal} miles">
      <div class="fw-head">
        <h2>Light up the sky</h2>
        <span>${goal} miles each</span>
      </div>
      <div class="fw-sky">
        ${stars()}
        <div class="fw-moon"></div>
        ${DISTANT}
        <div class="fw-goal"><span>${goal} mi</span></div>
        ${HILL}
        <div class="fw-cols"></div>
      </div>
    </section>`;

  const holder = container.querySelector(".fw-cols");
  const cols = new Map(); // person id -> column element

  function update(total, people) {
    const seen = new Set();

    people.forEach((person, i) => {
      seen.add(person.id);
      let col = cols.get(person.id);
      if (!col) {
        const kit = ROCKETS[i % ROCKETS.length];
        col = document.createElement("div");
        col.className = "fw-col";
        col.style.setProperty("--offset", `${(-(i * 0.37) % 1.8).toFixed(2)}s`);
        col.style.setProperty("--glow", kit[2]);
        col.innerHTML = `
          <div class="fw-lift">
            ${burst(kit[2], "a")}${burst("#ffffff", "b")}
            <span class="fw-miles"></span>
            ${rocket(kit)}
          </div>
          <span class="fw-name">${escapeHtml(person.name)}</span>`;
        holder.appendChild(col);
        cols.set(person.id, col);
      }

      col.style.setProperty("--pct", clamp((person.miles / goal) * 100, 0, 100).toFixed(2));
      col.classList.toggle("idle", person.miles <= 0);
      col.classList.toggle("done", person.miles >= goal);
      col.querySelector(".fw-miles").textContent = formatMiles(person.miles);
    });

    for (const [id, col] of cols) {
      if (!seen.has(id)) { col.remove(); cols.delete(id); }
    }
  }

  return { update };
}
