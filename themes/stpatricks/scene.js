// March's scene: a rainbow with one band per person. Each band grows from the
// low mist on the left toward the pot of gold as that person's miles add up.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

// Rainbow geometry, in the SVG's own units (viewBox 0 0 800 470).
const CX = 370;
const CY = 402;
const OUTER = 300;

const RAINBOW = ["#e8443a", "#f58a2b", "#f7d038", "#49b85c", "#2f9fd8", "#5a5fd6", "#a24fc7"];

// Seven people get the classic colours; any other number gets an even spread.
function bandColour(i, count) {
  if (count === RAINBOW.length) return RAINBOW[i];
  return `hsl(${Math.round((i / count) * 290)} 78% 56%)`;
}

export const SHAMROCK = `
  <path d="M12 12 C 8 9 5.5 6.5 7.5 4.2 C 9 2.6 11.3 3.3 12 5 C 12.7 3.3 15 2.6 16.5 4.2 C 18.5 6.5 16 9 12 12 Z" />
  <path d="M12 12 C 8 9 5.5 6.5 7.5 4.2 C 9 2.6 11.3 3.3 12 5 C 12.7 3.3 15 2.6 16.5 4.2 C 18.5 6.5 16 9 12 12 Z" transform="rotate(120 12 12)" />
  <path d="M12 12 C 8 9 5.5 6.5 7.5 4.2 C 9 2.6 11.3 3.3 12 5 C 12.7 3.3 15 2.6 16.5 4.2 C 18.5 6.5 16 9 12 12 Z" transform="rotate(240 12 12)" />
  <path d="M12 12 q0.6 5.5 3.6 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />`;

const clover = (x, y, s, delay) => `
  <g transform="translate(${x},${y}) scale(${s})">
    <g class="p-sway" style="animation-delay:${delay}s" fill="#1f7a3d" color="#1f7a3d">
      <g transform="translate(-12,-21)">${SHAMROCK}</g>
    </g>
  </g>`;

const sheep = (x, y, s, delay) => `
  <g transform="translate(${x},${y}) scale(${s})">
    <path d="M-9 0 V9 M-3 0 V9 M5 0 V9 M10 0 V9" stroke="#2b2b2b" stroke-width="2.2" stroke-linecap="round" />
    <g fill="#fff">
      <circle cx="-9" cy="-6" r="7" /><circle cx="-1" cy="-10" r="8" /><circle cx="8" cy="-8" r="7.5" />
      <circle cx="-4" cy="-1" r="7" /><circle cx="6" cy="-1" r="7" /><circle cx="13" cy="-3" r="5" />
    </g>
    <g transform="translate(-14,-8)">
      <g class="p-graze" style="animation-delay:${delay}s">
        <ellipse cx="-4" cy="2" rx="5.5" ry="4.5" fill="#2b2b2b" />
        <ellipse cx="-1" cy="-2.5" rx="2.6" ry="1.4" fill="#2b2b2b" />
        <circle cx="-5.5" cy="1" r="0.9" fill="#fff" />
      </g>
    </g>
  </g>`;

// A leprechaun dancing a jig. Each leg hangs from its hip at its own 0,0 so the
// kick animation can rotate it (see scene.css).
const LEPRECHAUN = `
  <g transform="translate(735,424) scale(1.45)">
    <ellipse cx="0" cy="1" rx="16" ry="3" fill="rgba(10,50,25,0.3)" />
    <g class="p-hop">
      ${["l", "r"].map((side) => `
        <g transform="translate(${side === "l" ? -4.5 : 4.5},-20)">
          <g class="p-leg ${side}">
            <rect x="-2.6" y="0" width="5.2" height="8" fill="#1f7a3d" />
            <rect x="-2.2" y="8" width="4.4" height="8" fill="#fff" />
            <path d="M-3 16 H${side === "l" ? "-7" : "7"} V19.5 H3 V16 Z" fill="#1c1c1c" transform="${side === "l" ? "" : "scale(-1,1) translate(0,0)"}" />
            <rect x="-1.4" y="16.4" width="2.8" height="2.4" fill="#f2c14e" />
          </g>
        </g>`).join("")}
      <g class="p-tilt">
        <!-- arms on hips -->
        <path d="M-9 -41 L-18 -32 L-10 -25 M9 -41 L18 -32 L10 -25" fill="none" stroke="#1a6a35" stroke-width="4.6"
          stroke-linecap="round" stroke-linejoin="round" />
        <!-- coat -->
        <path d="M-9.5 -44 Q0 -47 9.5 -44 L11.5 -17 H-11.5 Z" fill="#23924a" />
        <path d="M0 -45 V-18" stroke="#1a6a35" stroke-width="1.2" />
        <rect x="-11.4" y="-27" width="22.8" height="4.6" fill="#1c1c1c" />
        <rect x="-3.4" y="-28.2" width="6.8" height="7" rx="1" fill="none" stroke="#f2c14e" stroke-width="1.8" />
        <!-- head, beard, hat -->
        <circle cx="0" cy="-53" r="9" fill="#f3cfa6" />
        <path d="M-9.4 -54 Q-12 -38 0 -35.5 Q12 -38 9.4 -54 Q6 -47 0 -47.6 Q-6 -47 -9.4 -54 Z" fill="#e2702a" />
        <circle cx="-3.2" cy="-55" r="1.1" fill="#2b2b2b" /><circle cx="3.2" cy="-55" r="1.1" fill="#2b2b2b" />
        <path d="M-2.6 -49.6 Q0 -47.6 2.6 -49.6" fill="none" stroke="#7a3410" stroke-width="1" stroke-linecap="round" />
        <ellipse cx="0" cy="-61" rx="14.5" ry="3" fill="#1a6a35" />
        <path d="M-8.6 -61 L-9.6 -78 H9.6 L8.6 -61 Z" fill="#23924a" />
        <rect x="-9" y="-67" width="18" height="4.4" fill="#1c1c1c" />
        <rect x="-3" y="-68" width="6" height="6.4" rx="1" fill="none" stroke="#f2c14e" stroke-width="1.7" />
      </g>
    </g>
  </g>`;

function coins() {
  const spots = [[-52, 0], [-34, -6], [-14, -3], [8, -7], [30, -4], [50, 0], [-42, -15], [-22, -19], [0, -22], [22, -18], [42, -13], [-30, -30], [-8, -35], [14, -33], [34, -27], [2, -46], [-16, -45]];
  return spots.map(([x, y]) => `
    <g transform="translate(${598 + x},${366 + y})">
      <ellipse rx="13" ry="9" fill="#d99a1c" />
      <ellipse cy="-2" rx="13" ry="9" fill="#f6c93f" />
      <ellipse cy="-2" rx="8" ry="5" fill="none" stroke="#fbe38a" stroke-width="1.4" />
    </g>`).join("");
}

const sparkle = (x, y, s, delay) => `
  <path class="p-sparkle" style="animation-delay:${delay}s" transform="translate(${x},${y}) scale(${s})"
    d="M0 -10 L2.2 -2.2 L10 0 L2.2 2.2 L0 10 L-2.2 2.2 L-10 0 L-2.2 -2.2 Z" fill="#fff8d6" />`;

const backdrop = () => `
  <defs>
    <linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fd3f4" />
      <stop offset="0.7" stop-color="#d9f3ee" />
      <stop offset="1" stop-color="#eefbe6" />
    </linearGradient>
  </defs>
  <rect width="800" height="470" fill="url(#pSky)" />

  <!-- sun -->
  <g transform="translate(708,70)">
    <g class="p-rays" stroke="#ffd866" stroke-width="5" stroke-linecap="round">
      ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="0" y1="-44" x2="0" y2="-56" transform="rotate(${a})" />`).join("")}
    </g>
    <circle r="32" fill="#ffe27a" />
  </g>

  <!-- drifting clouds -->
  <g class="p-cloud" fill="#fff" opacity="0.9">
    <ellipse cx="0" cy="70" rx="46" ry="15" /><ellipse cx="-20" cy="60" rx="24" ry="16" /><ellipse cx="14" cy="55" rx="28" ry="20" />
  </g>
  <g class="p-cloud far" fill="#fff" opacity="0.75">
    <ellipse cx="0" cy="130" rx="34" ry="11" /><ellipse cx="-12" cy="122" rx="18" ry="12" /><ellipse cx="12" cy="119" rx="20" ry="14" />
  </g>

  <!-- far hill, with sheep grazing under the arch -->
  <path d="M0 362 Q 150 304 320 342 T 640 322 T 800 342 V470 H0 Z" fill="#86cc7d" />
  ${sheep(318, 366, 1.05, 0)}${sheep(420, 356, 0.85, -1.6)}`;

const foreground = () => `
  <!-- near hills hide the feet of the rainbow -->
  <path d="M0 400 Q 200 380 400 398 T 800 392 V470 H0 Z" fill="#43a653" />
  <path d="M0 434 Q 250 412 500 436 T 800 428 V470 H0 Z" fill="#2f8a45" />
  ${clover(52, 446, 1.3, 0)}${clover(250, 452, 1, -1)}${clover(430, 456, 1.2, -2)}${clover(790, 452, 1.1, -0.5)}

  <!-- low mist the rainbow rises from (kept shallow so small mileages still show) -->
  <g class="p-mist" fill="#fff">
    <ellipse cx="150" cy="406" rx="118" ry="20" /><ellipse cx="98" cy="394" rx="44" ry="18" />
    <ellipse cx="160" cy="390" rx="52" ry="20" /><ellipse cx="216" cy="396" rx="40" ry="16" />
  </g>

  <!-- pot of gold -->
  <ellipse cx="598" cy="452" rx="74" ry="9" fill="rgba(10,50,25,0.3)" />
  <path d="M556 446 l-8 12 M640 446 l8 12" stroke="#23262b" stroke-width="9" stroke-linecap="round" />
  ${coins()}
  <path d="M518 372 C 510 432 546 454 598 454 C 650 454 686 432 678 372 Z" fill="#23262b" />
  <path d="M534 392 C 532 426 556 442 580 444" fill="none" stroke="#4a4f57" stroke-width="5" stroke-linecap="round" opacity="0.7" />
  <path d="M514 366 H682 a6 6 0 0 1 0 12 H514 a6 6 0 0 1 0 -12 Z" fill="#33373d" />
  ${sparkle(560, 336, 1.1, 0)}${sparkle(628, 322, 0.8, -0.7)}${sparkle(598, 306, 1, -1.3)}${sparkle(652, 350, 0.7, -1.9)}

  ${LEPRECHAUN}`;

export function mountScene(container, goal) {
  container.innerHTML = `
    <section class="rainbow-run" aria-label="Rainbow: each person's progress toward ${goal} miles">
      <div class="p-head">
        <h2>Chasing the rainbow</h2>
        <span>${goal} miles each</span>
      </div>
      <svg class="p-scene" viewBox="0 0 800 470" aria-hidden="true">
        ${backdrop()}
        <g class="p-bands"></g>
        ${foreground()}
      </svg>
      <div class="p-legend"></div>
    </section>`;

  const bandsGroup = container.querySelector(".p-bands");
  const legend = container.querySelector(".p-legend");
  let builtFor = ""; // the list of people the bands were last drawn for
  let bands = [];

  // One arc per person, outermost first.
  function build(people) {
    const count = people.length;
    const width = Math.min(26, 160 / Math.max(count, 1));

    bandsGroup.innerHTML = people.map((person, i) => {
      const r = OUTER - width * (i + 0.5);
      const arc = `M${CX - r} ${CY} A ${r} ${r} 0 0 1 ${CX + r} ${CY}`;
      const colour = bandColour(i, count);
      return `
        <path d="${arc}" fill="none" stroke="${colour}" stroke-width="${width}" opacity="0.16" />
        <path class="p-band" d="${arc}" fill="none" stroke="${colour}" stroke-width="${width + 0.6}" />
        <g class="p-tip">
          <circle r="${(width * 0.5).toFixed(1)}" fill="#f6c93f" stroke="#fff6cf" stroke-width="1.6" />
        </g>`;
    }).join("");

    legend.innerHTML = people.map((person, i) => `
      <span class="p-chip">
        <i style="background:${bandColour(i, count)}"></i>${escapeHtml(person.name)} <b></b>
      </span>`).join("");

    const paths = bandsGroup.querySelectorAll(".p-band");
    const tips = bandsGroup.querySelectorAll(".p-tip");
    const chips = legend.querySelectorAll(".p-chip");

    bands = people.map((person, i) => {
      const r = OUTER - width * (i + 0.5);
      const length = Math.PI * r;
      paths[i].style.strokeDasharray = `${length} ${length}`;
      paths[i].style.strokeDashoffset = length; // nothing drawn yet
      return { r, length, path: paths[i], tip: tips[i], chip: chips[i] };
    });

    // let the empty state paint first, so the bands sweep in
    bandsGroup.getBoundingClientRect();
  }

  function update(total, people) {
    const key = people.map((p) => p.id).join("|");
    if (key !== builtFor) { build(people); builtFor = key; }

    people.forEach((person, i) => {
      const band = bands[i];
      const fraction = clamp(person.miles / goal, 0, 1);
      const angle = Math.PI * fraction; // 0 = left foot of the arc, PI = the pot

      band.path.style.strokeDashoffset = (band.length * (1 - fraction)).toFixed(1);
      band.tip.style.transform =
        `translate(${(CX - band.r * Math.cos(angle)).toFixed(1)}px, ${(CY - band.r * Math.sin(angle)).toFixed(1)}px)`;
      band.tip.style.opacity = fraction > 0.02 && fraction < 1 ? 1 : 0;

      band.chip.querySelector("b").textContent = formatMiles(person.miles);
      band.chip.classList.toggle("done", person.miles >= goal);
    });
  }

  return { update };
}
