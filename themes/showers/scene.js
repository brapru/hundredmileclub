// April's scene: a garden in the spring rain. Every person has a plant that grows
// from a seedling to a full bloom as their miles add up.

import { clamp, formatMiles, escapeHtml } from "../../js/util.js";

/* ---------- Flowers ---------- */

// [petal count, petal half-width, petal half-length, petal colour, centre colour]
const VARIETIES = [
  [8, 5.2, 11, "#ffffff", "#f6c93f"],   // daisy
  [5, 8.4, 10.5, "#ff9fc0", "#ffe08a"], // blossom
  [6, 6.6, 11, "#f25c7a", "#ffd166"],
  [10, 4.4, 11.5, "#ffd447", "#8a5a2b"], // sunflower
  [6, 6.6, 11, "#b98cf0", "#ffe08a"],
  [5, 8.4, 10.5, "#ff8a5c", "#ffe9a8"],
  [8, 5.2, 11, "#8fd0ff", "#fff3b0"],
  [6, 6.6, 11, "#ff6fae", "#fff3b0"]
];

// The head of a plant, 60 x 60 with the stem meeting it at the bottom centre.
// It shows one of three things depending on the classes scene.js sets on the
// column: two seed leaves, a closed green bud, or petals that open as --open
// goes from 0 to 1.
function head([count, rx, ry, petal, centre]) {
  let petals = "";
  for (let i = 0; i < count; i++) {
    petals += `<ellipse cx="30" cy="${(28 - ry * 0.95).toFixed(1)}" rx="${rx}" ry="${ry}" fill="${petal}" ` +
      `stroke="rgba(60,40,60,0.12)" stroke-width="0.8" transform="rotate(${(i * 360 / count).toFixed(0)} 30 28)" />`;
  }
  return `
    <svg class="f-head" viewBox="0 0 60 60" aria-hidden="true">
      <g class="f-seed" fill="#5fba5a">
        <ellipse cx="23.5" cy="51" rx="7.5" ry="3.6" transform="rotate(24 23.5 51)" />
        <ellipse cx="36.5" cy="51" rx="7.5" ry="3.6" transform="rotate(-24 36.5 51)" />
      </g>
      <path class="f-bud" d="M30 34 C 22 41 23 53 30 56 C 37 53 38 41 30 34 Z" fill="#4aa550" />
      <g class="f-petals">
        ${petals}
        <circle cx="30" cy="28" r="6.4" fill="${centre}" />
        <circle cx="28" cy="26" r="2" fill="#fff" opacity="0.35" />
      </g>
    </svg>`;
}

const LEAF = `
  <svg viewBox="0 0 24 14" aria-hidden="true">
    <path d="M0 9 C 6 -2 18 -2 24 5 C 18 14 7 15 0 9 Z" fill="#4fae55" />
    <path d="M1 9 C 8 6 15 5 22 5" fill="none" stroke="#3a8c42" stroke-width="1" />
  </svg>`;

const BEE = `
  <svg class="f-bee" viewBox="0 0 20 14" aria-hidden="true">
    <ellipse class="f-wing" cx="9" cy="3.4" rx="4" ry="3" fill="#fff" opacity="0.85" />
    <ellipse cx="10" cy="8.4" rx="6.6" ry="4.4" fill="#f6c93f" />
    <path d="M8 4.3 V12.5 M11.6 4.2 V12.6" stroke="#2b2b2b" stroke-width="1.8" />
    <circle cx="15.2" cy="7.6" r="1" fill="#2b2b2b" />
  </svg>`;

/* ---------- Backdrop ---------- */

const cloud = (cls) => `
  <svg class="s-cloud ${cls}" viewBox="0 0 120 50" aria-hidden="true">
    <path d="M22 44 a16 16 0 0 1 2 -31 a22 22 0 0 1 41 -4 a18 18 0 0 1 31 9 a13.5 13.5 0 0 1 0 26 Z" />
  </svg>`;

function rain(count) {
  let out = "";
  for (let i = 0; i < count; i++) {
    out += `<i class="s-drop" style="left:${(Math.random() * 104 - 2).toFixed(1)}%;` +
      `animation-duration:${(0.9 + Math.random() * 0.7).toFixed(2)}s;` +
      `animation-delay:${(-Math.random() * 2).toFixed(2)}s;opacity:${(0.35 + Math.random() * 0.4).toFixed(2)}"></i>`;
  }
  return out;
}

function grass() {
  let d = "M0 20";
  for (let x = 0; x < 1000; x += 12) {
    const tip = 3 + Math.random() * 11;
    d += ` L${x + 3} ${tip.toFixed(0)} L${x + 6} 20 L${x + 9} ${(tip + 5).toFixed(0)} L${x + 12} 20`;
  }
  return `<svg class="s-grass" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true"><path d="${d} Z" /></svg>`;
}

const SNAIL = `
  <svg class="s-snail" viewBox="0 0 44 30" aria-hidden="true">
    <g class="s-inch">
      <path d="M4 26 Q 6 20 16 21 L34 21 Q 41 20 40 11" fill="none" stroke="#c9a06a" stroke-width="6" stroke-linecap="round" />
      <path d="M40 11 L42 3 M38 11 L36 4" stroke="#c9a06a" stroke-width="1.6" stroke-linecap="round" />
      <circle cx="42" cy="3" r="1.5" fill="#3a2a1c" /><circle cx="36" cy="4" r="1.5" fill="#3a2a1c" />
    </g>
    <circle cx="19" cy="13" r="11" fill="#b5653a" />
    <path d="M19 13 m-7 0 a7 7 0 1 1 7 7 a4.4 4.4 0 1 1 -4.4 -4.4" fill="none" stroke="#7d3f20" stroke-width="2" stroke-linecap="round" />
  </svg>`;

/* ---------- Scene ---------- */

export function mountScene(container, goal) {
  container.innerHTML = `
    <section class="rain-garden" aria-label="Garden: each person's progress toward ${goal} miles">
      <div class="s-head">
        <h2>Watch it grow</h2>
        <span>${goal} miles each</span>
      </div>
      <div class="s-sky">
        <div class="s-sun"></div>
        ${cloud("one")}${cloud("two")}${cloud("three")}
        <div class="s-rain">${rain(36)}</div>
        <div class="s-goal"><span>Full bloom</span></div>
        <div class="s-soil"></div>
        ${grass()}
        ${SNAIL}
        <div class="plants"></div>
      </div>
    </section>`;

  const holder = container.querySelector(".plants");
  const cols = new Map(); // person id -> column element

  function update(total, people) {
    const seen = new Set();

    people.forEach((person, i) => {
      seen.add(person.id);
      let col = cols.get(person.id);
      if (!col) {
        col = document.createElement("div");
        col.className = "f-col";
        col.style.setProperty("--sway", `${(3.6 + (i % 4) * 0.6).toFixed(1)}s`);
        col.style.setProperty("--offset", `${(-(i * 0.8) % 4).toFixed(1)}s`);
        col.innerHTML = `
          <div class="f-plant">
            <div class="f-stem"></div>
            <div class="f-leaf a">${LEAF}</div>
            <div class="f-leaf b">${LEAF}</div>
            <div class="f-leaf c">${LEAF}</div>
            <div class="f-top">${head(VARIETIES[i % VARIETIES.length])}${BEE}</div>
          </div>
          <div class="f-label">
            <span class="f-name">${escapeHtml(person.name)}</span>
            <span class="f-miles"></span>
          </div>`;
        holder.appendChild(col);
        cols.set(person.id, col);
      }

      const pct = clamp((person.miles / goal) * 100, 0, 100);
      col.style.setProperty("--pct", pct.toFixed(2));
      // petals start to show at the halfway point and are fully open at the goal
      col.style.setProperty("--open", clamp((pct - 50) / 50, 0, 1).toFixed(3));

      col.classList.toggle("seedling", pct < 3);
      col.classList.toggle("budding", pct >= 3 && pct < 50);
      col.classList.toggle("flowering", pct >= 50);
      col.classList.toggle("leaf-a", pct >= 10);
      col.classList.toggle("leaf-b", pct >= 30);
      col.classList.toggle("leaf-c", pct >= 60);
      col.classList.toggle("done", person.miles >= goal);

      col.querySelector(".f-miles").textContent = formatMiles(person.miles);
    });

    for (const [id, col] of cols) {
      if (!seen.has(id)) { col.remove(); cols.delete(id); }
    }
  }

  return { update };
}
