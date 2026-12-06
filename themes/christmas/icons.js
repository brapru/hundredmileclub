// Hand-drawn icons for the Christmas theme.

// Small line icons, used as <svg class="icon"><use href="#i-gift" /></svg>
export const SPRITE = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-gift" viewBox="0 0 24 24">
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M12 8v13" />
    <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
  </symbol>
  <symbol id="i-star" viewBox="0 0 24 24">
    <polygon
      points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </symbol>
  <symbol id="i-tree" viewBox="0 0 24 24">
    <path
      d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z" />
    <path d="M12 22v-3" />
  </symbol>
  <symbol id="i-sparkle" viewBox="0 0 24 24">
    <path
      d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </symbol>
  <symbol id="i-back" viewBox="0 0 24 24">
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </symbol>
</svg>
`;

// Larger two-tone icons for the three summary cells
export const ICON_MILES = `
<svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
  <g transform="translate(24 25) rotate(30)">
    <g class="g" opacity="0.4">
      <ellipse cx="-6" cy="9" rx="3.4" ry="4.6" />
      <ellipse cx="-6" cy="16" rx="2.4" ry="2.7" />
    </g>
    <g class="g" opacity="0.7">
      <ellipse cx="6" cy="-1" rx="3.4" ry="4.6" />
      <ellipse cx="6" cy="6" rx="2.4" ry="2.7" />
    </g>
    <g class="c">
      <ellipse cx="-6" cy="-11" rx="3.4" ry="4.6" />
      <ellipse cx="-6" cy="-4" rx="2.4" ry="2.7" />
    </g>
  </g>
</svg>
`;

export const ICON_TRAVELERS = `
<svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
  <path class="gs" d="M6 9 V42" stroke-width="2.5" />
  <circle class="g" cx="17" cy="12" r="4.6" />
  <path class="g" d="M17 18 C11 18 9 27 8 42 H26 C25 27 23 18 17 18 Z" />
  <circle class="cs" cx="32" cy="18" r="6.6" stroke-width="1.4" opacity="0.7" />
  <circle class="c" cx="32" cy="18" r="4" />
  <path class="c" d="M32 23 C27 23 25.5 30 25 42 H39 C38.5 30 37 23 32 23 Z" />
</svg>
`;

export const ICON_DESTINATION = `
<svg class="ico" viewBox="0 0 48 48" aria-hidden="true">
  <path class="c" d="M24 1 L25.7 6.3 L31 8 L25.7 9.7 L24 15 L22.3 9.7 L17 8 L22.3 6.3 Z" />
  <path class="gs" d="M5 28 L24 17 L43 28" />
  <path class="gs" d="M10 26 V43 M38 26 V43" />
  <path class="gs" d="M5 43 H43" stroke-width="2.5" />
  <path class="c" d="M17 32 H31 L29 38 H19 Z" />
  <path class="cs" d="M20 38 L18 43 M28 38 L30 43" />
</svg>
`;
