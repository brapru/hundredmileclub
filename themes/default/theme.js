// Default theme: the original Giddy Up look, with a goal for each person.
// Used by any month that doesn't have its own theme yet.
//
// A theme is one object. Only id, title, header and goal are required; anything
// else falls back to the built-in behaviour. See themes/christmas/theme.js for a
// theme that overrides nearly everything.

const here = (file) => new URL(file, import.meta.url).href;

export default {
  id: "default",

  // Miles each person aims for this month.
  goal: 50,

  title: "Giddy Up 100 Mile Club",
  header: `<img class="hero-sign" src="${here("../../assets/giddy-up-header.png")}" alt="Giddy Up 100 Mile Club" />`,
  updateHeader:
    `<img class="hero-sign" src="${here("../../assets/giddy-up-header.png")}" alt="Giddy Up 100 Mile Club" />` +
    `<h1>Update Your Miles</h1>`,

  // Colours and fonts come from css/base.css, so there's no stylesheet here.
  css: [],
  favicon: { png: here("./favicon-32.png"), touch: here("./favicon-192.png") }
};
