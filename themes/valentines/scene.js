// February's scene: a sunset sky of heart balloons. Every person has a balloon
// that floats higher as their miles add up, until it reaches the goal line.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

const HEART = "M24 44 C 6 30 2 20 2 13 C 2 6 8 2 13.5 2 C 18 2 22 4.5 24 8.5 C 26 4.5 30 2 34.5 2 C 40 2 46 6 46 13 C 46 20 42 30 24 44 Z";

const COLOURS = ["#e03e6b", "#f2668b", "#c2255c", "#f08c5a", "#9c4fd6", "#e8507a", "#d6336c", "#b83280"];

function balloon(colour) {
  return `
    <svg class="b-heart" viewBox="0 0 48 50" aria-hidden="true">
      <g class="b-beat">
        <path d="${HEART}" fill="${colour}" />
        <path d="${HEART}" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.2" />
        <ellipse cx="14" cy="12" rx="5.5" ry="3.6" fill="#fff" opacity="0.4" transform="rotate(-28 14 12)" />
        <path d="M21.6 44 L24 42 L26.4 44 L24 47.4 Z" fill="${colour}" />
        <text class="b-miles" x="24" y="24.5" text-anchor="middle"></text>
      </g>
    </svg>`;
}

const cloud = (cls) => `
  <svg class="v-cloud ${cls}" viewBox="0 0 120 50" aria-hidden="true">
    <path d="M22 44 a16 16 0 0 1 2 -31 a22 22 0 0 1 41 -4 a18 18 0 0 1 31 9 a13.5 13.5 0 0 1 0 26 Z" fill="#fff" />
  </svg>`;

// Two lovebirds that cross the sky now and then, trailing a small heart.
const BIRDS = `
  <svg class="v-birds" viewBox="0 0 90 40" aria-hidden="true">
    <g fill="none" stroke="#5b1a3c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path class="v-wing" d="M40 20 q7 -10 14 -2 q7 -8 14 2" />
      <path class="v-wing late" d="M62 9 q6 -8 11 -1 q5 -7 11 1" />
    </g>
    <path class="v-trail" d="${HEART}" fill="#ffd6e0" transform="translate(8 16) scale(0.3)" />
  </svg>`;

export function mountScene(container, goal) {
  container.innerHTML = `
    <section class="balloon-sky" aria-label="Heart balloons: each person's progress toward ${goal} miles">
      <div class="v-head">
        <h2>Hearts on the rise</h2>
        <span>${goal} miles each</span>
      </div>
      <div class="v-sky">
        <div class="v-sun"></div>
        ${cloud("one")}${cloud("two")}${cloud("three")}
        ${BIRDS}
        <div class="v-goal"><span>${goal} miles</span></div>
        <svg class="v-hills" viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 46 Q 160 6 340 34 T 680 26 T 1000 40 V90 H0 Z" fill="#8a2a57" />
          <path d="M0 62 Q 220 30 460 54 T 1000 50 V90 H0 Z" fill="#5b1a3c" />
        </svg>
        <div class="balloons"></div>
      </div>
    </section>`;

  const holder = container.querySelector(".balloons");
  const cols = new Map(); // person id -> column element

  function update(total, people) {
    const seen = new Set();

    people.forEach((person, i) => {
      seen.add(person.id);
      let col = cols.get(person.id);
      if (!col) {
        col = document.createElement("div");
        col.className = "b-col";
        col.style.setProperty("--sway", `${(4.2 + (i % 4) * 0.7).toFixed(1)}s`);
        col.style.setProperty("--offset", `${(-(i * 0.9) % 5).toFixed(1)}s`);
        col.innerHTML = `
          <div class="b-rig">
            <div class="b-string"></div>
            ${balloon(COLOURS[i % COLOURS.length])}
          </div>
          <div class="b-name">${escapeHtml(person.name)}</div>`;
        holder.appendChild(col);
        cols.set(person.id, col);
      }

      const miles = formatMiles(person.miles);
      const label = col.querySelector(".b-miles");
      label.textContent = miles;
      label.classList.toggle("long", miles.length > 4);

      col.style.setProperty("--pct", clamp((person.miles / goal) * 100, 0, 100).toFixed(2));
      col.classList.toggle("done", person.miles >= goal);
    });

    for (const [id, col] of cols) {
      if (!seen.has(id)) { col.remove(); cols.delete(id); }
    }
  }

  return { update };
}
