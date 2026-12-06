// The December scene: an animated road from Nazareth to Bethlehem.
// The family's combined miles move the travelers along it.
import { clamp, formatMiles } from "../../js/util.js";

const MARKUP = `
<section class="journey" aria-label="Journey map from Nazareth to Bethlehem">
  <svg id="mapSvg" viewBox="0 0 1000 440" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0a1b33" />
        <stop offset="55%" stop-color="#143055" />
        <stop offset="100%" stop-color="#20507a" />
      </linearGradient>
      <linearGradient id="snowHill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f4f9ff" />
        <stop offset="100%" stop-color="#cfe0f0" />
      </linearGradient>
      <linearGradient id="snowHill2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dfecfa" />
        <stop offset="100%" stop-color="#b7cde4" />
      </linearGradient>
      <linearGradient id="pathGold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#f6d884" />
        <stop offset="100%" stop-color="#e9b949" />
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="rgba(246,216,132,0.9)" />
        <stop offset="100%" stop-color="rgba(246,216,132,0)" />
      </radialGradient>
      <radialGradient id="moon" cx="40%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#fffdf2" />
        <stop offset="100%" stop-color="#e7edc8" />
      </radialGradient>
    </defs>

    <!-- sky -->
    <rect x="0" y="0" width="1000" height="300" fill="url(#sky)" />
    <g id="stars"></g>

    <!-- moon -->
    <g id="moonGroup">
      <circle cx="120" cy="80" r="34" fill="url(#moon)" opacity="0.9" />
      <circle cx="105" cy="70" r="30" fill="#0a1b33" opacity="0.55" />
    </g>

    <!-- Star of Bethlehem -->
    <g id="starGroup">
    <circle cx="920" cy="92" r="70" fill="url(#glow)" />
    <g id="starRays" opacity="0.8">
      <line x1="920" y1="20" x2="920" y2="164" stroke="url(#glow)" stroke-width="3" />
      <line x1="848" y1="92" x2="992" y2="92" stroke="url(#glow)" stroke-width="3" />
      <line x1="872" y1="44" x2="968" y2="140" stroke="url(#glow)" stroke-width="2" />
      <line x1="968" y1="44" x2="872" y2="140" stroke="url(#glow)" stroke-width="2" />
    </g>
    <path id="bethStar" d="M920 58 L932 84 L960 88 L938 106 L945 134 L920 118 L895 134 L902 106 L880 88 L908 84 Z"
      fill="#fff4cf" stroke="#f6d884" stroke-width="1.5" />
    </g>

    <!-- hills -->
    <path id="hillBack" d="M0 300 Q 150 230 320 268 T 640 250 T 1000 236 L1000 440 L0 440 Z" fill="url(#snowHill2)" />
    <path id="hillFront" d="M0 340 Q 200 290 420 322 T 760 318 T 1000 322 L1000 440 L0 440 Z" fill="url(#snowHill)" />

    <!-- faint distant trees -->
    <g id="trees" fill="#8fb39c" opacity="0.5"></g>

    <!-- journey path (faint base) -->
    <path id="journeyPath"
      d="M80 330 C 180 372 260 300 360 320 C 450 338 520 270 610 294 C 700 316 760 252 840 252 C 884 252 906 246 920 240"
      fill="none" stroke="#9fb0c4" stroke-width="7" stroke-linecap="round"
      stroke-dasharray="2 14" opacity="0.85" />

    <!-- traveled overlay -->
    <path id="traveledPath" class="traveled"
      d="M80 330 C 180 372 260 300 360 320 C 450 338 520 270 610 294 C 700 316 760 252 840 252 C 884 252 906 246 920 240"
      fill="none" stroke="url(#pathGold)" stroke-width="7" stroke-linecap="round" />

    <!-- milestone ticks (built by JS) -->
    <g id="milestones"></g>

    <!-- Nazareth marker -->
    <g id="mkNazareth" transform="translate(80,330)">
      <circle r="7" fill="#c62d32" stroke="#fff" stroke-width="2.5" />
      <g transform="translate(-14,-54)">
        <rect x="0" y="12" width="28" height="20" rx="2" fill="#b9472f" />
        <path d="M-3 12 L14 -2 L31 12 Z" fill="#8c2f1e" />
        <rect x="9" y="20" width="10" height="12" fill="#f6d884" />
      </g>
      <text x="0" y="26" text-anchor="middle" fill="#0a1b33" font-size="16"
        font-family="'Mountains of Christmas', cursive" font-weight="700">Nazareth</text>
    </g>

    <!-- Jerusalem marker -->
    <g id="mkJerusalem" transform="translate(762,250)">
      <circle r="5.5" fill="#1f6f43" stroke="#fff" stroke-width="2" />
      <g transform="translate(-13,-46)">
        <rect x="0" y="12" width="26" height="18" rx="2" fill="#d9c08a" />
        <path d="M-3 12 L13 0 L29 12 Z" fill="#b89b5f" />
        <rect x="9" y="19" width="8" height="11" fill="#7a5f2e" />
      </g>
      <text x="0" y="-52" text-anchor="middle" fill="#dfe9f5" font-size="13"
        font-family="'Mountains of Christmas', cursive" font-weight="700">Jerusalem</text>
    </g>

    <!-- Bethlehem marker -->
    <g id="mkBethlehem" transform="translate(920,240)">
      <circle r="7" fill="#1f6f43" stroke="#fff" stroke-width="2.5" />
      <g transform="translate(-16,-52)">
        <rect x="0" y="12" width="32" height="22" rx="2" fill="#e9dcbf" />
        <path d="M-3 12 L16 -3 L35 12 Z" fill="#c9b483" />
        <rect x="11" y="20" width="10" height="14" fill="#8a6b32" />
      </g>
      <text x="0" y="30" text-anchor="middle" fill="#0a1b33" font-size="18"
        font-family="'Mountains of Christmas', cursive" font-weight="700">Bethlehem</text>
    </g>

    <!-- ============ CARAVAN (Mary, Joseph & donkey) ============ -->
    <g id="caravan" transform="translate(30,260)">
      <g class="bob">
        <!-- ground shadow -->
        <ellipse cx="50" cy="73" rx="34" ry="6" fill="rgba(10,27,51,0.35)" />

        <!-- Joseph (walking behind, with staff + lantern) -->
        <g>
          <line x1="12" y1="18" x2="7" y2="70" stroke="#6b4a24" stroke-width="2.5" stroke-linecap="round" />
          <circle class="lantern" cx="12" cy="20" r="6" fill="url(#glow)" />
          <circle cx="12" cy="20" r="2.6" fill="#ffd34d" />
          <!-- body -->
          <path d="M18 70 L15 40 Q22 33 29 40 L26 70 Z" fill="#2d5a8c" stroke="rgba(255,255,255,0.4)"
            stroke-width="0.8" />
          <!-- head -->
          <circle cx="22" cy="31" r="7" fill="#e9c49a" />
          <path d="M14 31 Q22 20 30 31 L30 34 Q22 27 14 34 Z" fill="#7a4a22" />
        </g>

        <!-- Donkey (facing right) -->
        <g fill="#5a4632" stroke="rgba(255,255,255,0.35)" stroke-width="0.8">
          <!-- legs -->
          <rect x="40" y="55" width="4.5" height="17" rx="2" />
          <rect x="52" y="55" width="4.5" height="17" rx="2" />
          <rect x="64" y="55" width="4.5" height="17" rx="2" />
          <rect x="76" y="55" width="4.5" height="17" rx="2" />
          <!-- body -->
          <ellipse cx="60" cy="50" rx="26" ry="13" />
          <!-- tail -->
          <path d="M34 46 q-7 2 -6 12" fill="none" stroke="#5a4632" stroke-width="3" stroke-linecap="round" />
          <!-- neck + head -->
          <path d="M80 50 Q92 46 92 34 L86 34 Q84 44 76 46 Z" />
          <ellipse cx="90" cy="30" rx="8" ry="6" />
          <!-- ears -->
          <path d="M86 26 q-3 -12 2 -14 q3 8 2 14 z" />
          <path d="M92 25 q0 -13 5 -13 q0 9 -3 14 z" />
          <!-- muzzle -->
          <ellipse cx="96" cy="33" rx="3.5" ry="3" fill="#3a2d20" stroke="none" />
        </g>

        <!-- Mary seated on the donkey -->
        <g>
          <path d="M52 48 Q60 30 70 48 Z" fill="#7a1f4b" stroke="rgba(255,255,255,0.4)" stroke-width="0.8" />
          <circle cx="61" cy="30" r="7" fill="#e9c49a" />
          <path d="M53 30 Q61 18 69 30 L69 36 Q61 28 53 36 Z" fill="#9d2a63" />
          <!-- soft halo -->
          <circle cx="61" cy="29" r="11" fill="none" stroke="rgba(246,216,132,0.55)" stroke-width="1.5" />
        </g>
      </g>
    </g>

    <!-- ============ ELF RUNNERS (placed on the path by JS, just ahead of the donkey) ============ -->
    <!-- boy elf: green tunic, red cap -->
    <g id="elfBoy" class="elf-pos" transform="translate(130,330)">
      <ellipse cx="0" cy="1" rx="8" ry="2.2" fill="rgba(10,27,51,0.3)" />
      <g class="elf-hop">
        <g transform="translate(0,-13.2) scale(1.15)">
          <!-- back arm -->
          <g transform="translate(0.8,-7.6)">
            <line class="limb" x1="0" y1="0" x2="0" y2="6" stroke="#1f6f43" stroke-width="2.2"
              stroke-linecap="round" />
          </g>
          <!-- legs -->
          <g>
            <g class="limb" style="animation-delay:-0.25s">
              <line x1="0" y1="0" x2="0" y2="9.5" stroke="#8c1f22" stroke-width="2.6" stroke-linecap="round" />
              <path d="M-1.2 10 H3.6 L5 8.4" fill="none" stroke="#3a2d20" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <g class="limb">
              <line x1="0" y1="0" x2="0" y2="9.5" stroke="#c62d32" stroke-width="2.6" stroke-linecap="round" />
              <path d="M-1.2 10 H3.6 L5 8.4" fill="none" stroke="#3a2d20" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round" />
            </g>
          </g>
          <!-- body + head, leaning into the run -->
          <g transform="rotate(10)">
            <path d="M-3.6 1 L-2.6 -9 Q0.3 -10.6 3.2 -9 L4.3 1 Z" fill="#2fa05f"
              stroke="rgba(255,255,255,0.45)" stroke-width="0.5" />
            <path d="M-3.3 -2.4 H4" stroke="#3a2d20" stroke-width="1.3" />
            <rect x="-0.4" y="-3.3" width="1.8" height="1.8" fill="#f6d884" />
            <path d="M-2.4 -13.4 l-3 -1.8 l2.4 3 z" fill="#e9c49a" />
            <circle cx="0.5" cy="-13" r="3.7" fill="#e9c49a" />
            <path d="M-3.3 -14.8 L4.3 -15.6 Q0 -24 -6.6 -21.4 Q-2.6 -20.4 -3.3 -14.8 Z" fill="#c62d32" />
            <path d="M-3.3 -14.8 L4.3 -15.6" stroke="#fff8ec" stroke-width="1.6" stroke-linecap="round" />
            <circle cx="-6.6" cy="-21.4" r="1.4" fill="#fff8ec" />
          </g>
          <!-- front arm -->
          <g transform="translate(0.8,-7.6)">
            <line class="limb" x1="0" y1="0" x2="0" y2="6" stroke="#2fa05f" stroke-width="2.2"
              stroke-linecap="round" style="animation-delay:-0.25s" />
          </g>
        </g>
      </g>
    </g>

    <!-- girl elf: red dress, green cap, braid -->
    <g id="elfGirl" class="elf-pos" transform="translate(146,330)">
      <ellipse cx="0" cy="1" rx="8" ry="2.2" fill="rgba(10,27,51,0.3)" />
      <g class="elf-hop" style="animation-delay:-0.12s">
        <g transform="translate(0,-13.2) scale(1.15)">
          <!-- back arm -->
          <g transform="translate(0.8,-7.6)">
            <line class="limb" x1="0" y1="0" x2="0" y2="6" stroke="#8c1f22" stroke-width="2.2"
              stroke-linecap="round" style="animation-delay:-0.37s" />
          </g>
          <!-- legs -->
          <g>
            <g class="limb" style="animation-delay:-0.12s">
              <line x1="0" y1="0" x2="0" y2="9.5" stroke="#14402b" stroke-width="2.6" stroke-linecap="round" />
              <path d="M-1.2 10 H3.6 L5 8.4" fill="none" stroke="#3a2d20" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <g class="limb" style="animation-delay:-0.37s">
              <line x1="0" y1="0" x2="0" y2="9.5" stroke="#1f6f43" stroke-width="2.6" stroke-linecap="round" />
              <path d="M-1.2 10 H3.6 L5 8.4" fill="none" stroke="#3a2d20" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round" />
            </g>
          </g>
          <!-- body + head, leaning into the run -->
          <g transform="rotate(10)">
            <path d="M-2.6 -12 q-4.6 0.6 -5.6 5.6" fill="none" stroke="#b5622a" stroke-width="2"
              stroke-linecap="round" />
            <path d="M-5.2 2 L-2.4 -9 Q0.3 -10.6 3 -9 L5.8 2 Z" fill="#d23b41"
              stroke="rgba(255,255,255,0.45)" stroke-width="0.5" />
            <path d="M-5 1.2 L5.6 1.2" stroke="#fff8ec" stroke-width="1.3" stroke-linecap="round" />
            <path d="M-2.4 -13.4 l-3 -1.8 l2.4 3 z" fill="#e9c49a" />
            <circle cx="0.5" cy="-13" r="3.7" fill="#e9c49a" />
            <path d="M-3.3 -14.8 L4.3 -15.6 Q0 -24 -6.6 -21.4 Q-2.6 -20.4 -3.3 -14.8 Z" fill="#2fa05f" />
            <path d="M-3.3 -14.8 L4.3 -15.6" stroke="#fff8ec" stroke-width="1.6" stroke-linecap="round" />
            <circle cx="-6.6" cy="-21.4" r="1.4" fill="#fff8ec" />
          </g>
          <!-- front arm -->
          <g transform="translate(0.8,-7.6)">
            <line class="limb" x1="0" y1="0" x2="0" y2="6" stroke="#d23b41" stroke-width="2.2"
              stroke-linecap="round" style="animation-delay:-0.12s" />
          </g>
        </g>
      </g>
    </g>
  </svg>
</section>

<div class="progress-panel">
  <p class="headline" id="journeyHeadline">Leaving Nazareth…</p>
  <p class="remaining" id="journeyRemaining">90 miles to Bethlehem</p>
  <div class="candy-track">
    <div class="candy-fill" id="candyFill"></div>
  </div>
  <div class="progress-pct" id="journeyPct">0% of the way there</div>
</div>
`;

export function mountScene(container, GOAL) {
  container.innerHTML = MARKUP;

  /* ---------- Map layouts ----------
     Desktop gets the wide panorama. Phones get the same scene squeezed into half
     the width, so the whole road still fits on screen but everything on it is
     drawn twice as large. */
  const LAYOUTS = {
    wide: {
      viewBox: "0 0 1000 440", width: 1000,
      path: "M80 330 C 180 372 260 300 360 320 C 450 338 520 270 610 294 C 700 316 760 252 840 252 C 884 252 906 246 920 240",
      hillBack: "M0 300 Q 150 230 320 268 T 640 250 T 1000 236 L1000 440 L0 440 Z",
      hillFront: "M0 340 Q 200 290 420 322 T 760 318 T 1000 322 L1000 440 L0 440 Z",
      moon: [0, 0], star: [0, 0],
      nazareth: [80, 330], jerusalem: [762, 250], bethlehem: [920, 240],
      trees: [[60, 300], [68, 290], [250, 286], [690, 272], [860, 260]],
      stars: 70
    },
    narrow: {
      viewBox: "0 0 500 440", width: 500,
      path: "M72 345 C 120 372 160 318 215 330 C 265 340 305 292 350 282 C 385 274 405 262 420 256",
      hillBack: "M0 300 Q 80 240 170 272 T 330 252 T 500 236 L500 440 L0 440 Z",
      hillFront: "M0 350 Q 100 300 210 330 T 380 300 T 500 300 L500 440 L0 440 Z",
      moon: [-50, -12], star: [-500, -14],
      nazareth: [72, 345], jerusalem: null, bethlehem: [420, 256], // no room for Jerusalem's label
      trees: [[26, 292], [150, 280], [452, 236]],
      stars: 45
    }
  };

  const journeyPath = document.getElementById("journeyPath");
  const traveledPath = document.getElementById("traveledPath");
  const caravan = document.getElementById("caravan");
  let pathLen = 0;
  let lastTotal = 0;

  function applyLayout(L) {
    const move = (id, [x, y]) =>
      document.getElementById(id).setAttribute("transform", `translate(${x},${y})`);

    document.getElementById("mapSvg").setAttribute("viewBox", L.viewBox);
    journeyPath.setAttribute("d", L.path);
    traveledPath.setAttribute("d", L.path);
    document.getElementById("hillBack").setAttribute("d", L.hillBack);
    document.getElementById("hillFront").setAttribute("d", L.hillFront);
    move("moonGroup", L.moon);
    move("starGroup", L.star);
    move("mkNazareth", L.nazareth);
    document.getElementById("mkJerusalem").style.display = L.jerusalem ? "" : "none";
    if (L.jerusalem) move("mkJerusalem", L.jerusalem);
    move("mkBethlehem", L.bethlehem);

    document.getElementById("trees").innerHTML =
      L.trees.map(([x, y]) => `<path d="M${x} ${y} l9 -24 l9 24 z" />`).join("");

    // starfield
    let s = "";
    for (let i = 0; i < L.stars; i++) {
      const x = Math.random() * L.width;
      const y = Math.random() * 250;
      const r = Math.random() * 1.3 + 0.3;
      const delay = (Math.random() * 3).toFixed(2);
      s += `<circle class="star-twinkle" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" ` +
        `fill="#ffffff" style="animation-delay:${delay}s" />`;
    }
    document.getElementById("stars").innerHTML = s;

    pathLen = journeyPath.getTotalLength();
    traveledPath.style.strokeDasharray = pathLen;

    // milestone ticks every 15 miles
    let out = "";
    for (let m = 15; m < GOAL; m += 15) {
      const pt = journeyPath.getPointAtLength((m / GOAL) * pathLen);
      out += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.5" fill="#fff" ` +
        `stroke="#e9b949" stroke-width="1.5" />` +
        `<text x="${pt.x.toFixed(1)}" y="${(pt.y + 18).toFixed(1)}" text-anchor="middle" ` +
        `fill="#13324f" font-size="11" font-family="Spectral, serif">${m}</text>`;
    }
    document.getElementById("milestones").innerHTML = out;
  }

  const phoneQuery = window.matchMedia("(max-width: 720px)");
  applyLayout(phoneQuery.matches ? LAYOUTS.narrow : LAYOUTS.wide);
  phoneQuery.addEventListener("change", (e) => {
    applyLayout(e.matches ? LAYOUTS.narrow : LAYOUTS.wide);
    updateJourney(lastTotal);
  });

  function placeCaravan(fraction) {
    const pt = journeyPath.getPointAtLength(fraction * pathLen);
    // anchor the donkey's feet (~62,73 local) onto the path
    caravan.setAttribute("transform", `translate(${(pt.x - 62).toFixed(1)}, ${(pt.y - 71).toFixed(1)})`);

    // the elves run a little ahead, each standing on the path at their own spot
    placeElf(document.getElementById("elfBoy"), fraction, 48);
    placeElf(document.getElementById("elfGirl"), fraction, 65);
  }

  function placeElf(el, fraction, ahead) {
    const s = fraction * pathLen + ahead;
    const past = Math.max(s - pathLen, 0); // beyond Bethlehem: keep running level
    const pt = journeyPath.getPointAtLength(Math.min(s, pathLen));
    el.setAttribute("transform", `translate(${(pt.x + past).toFixed(1)}, ${(pt.y + 1).toFixed(1)})`);
  }

  function updateJourney(totalMiles) {
    const fraction = clamp(totalMiles / GOAL, 0, 1);
    traveledPath.style.strokeDashoffset = (pathLen * (1 - fraction)).toFixed(2);
    placeCaravan(fraction);
    lastTotal = totalMiles;

    const remaining = Math.max(GOAL - totalMiles, 0);
    const pct = Math.round(fraction * 100);
    document.getElementById("candyFill").style.width = `${(fraction * 100).toFixed(1)}%`;

    const headline = document.getElementById("journeyHeadline");
    const rem = document.getElementById("journeyRemaining");
    const pctEl = document.getElementById("journeyPct");

    if (totalMiles >= GOAL) {
      const star = '<svg class="icon fill gold" aria-hidden="true"><use href="#i-star" /></svg>';
      headline.innerHTML = `${star} We've arrived in <b>Bethlehem!</b> ${star}`;
      rem.textContent = `${formatMiles(totalMiles)} miles walked together — journey complete!`;
      pctEl.textContent = "100% of the way there";
    } else {
      headline.innerHTML = `<b>${formatMiles(totalMiles)}</b> of ${GOAL} miles walked together`;
      rem.textContent = `${formatMiles(remaining)} miles to Bethlehem`;
      pctEl.textContent = `${pct}% of the way there`;
    }
  }

  updateJourney(0); // start at Nazareth until live data arrives
  requestAnimationFrame(() => requestAnimationFrame(() => {
    container.querySelector(".journey").classList.add("animate");
  }));
  return { update: updateJourney };
}
