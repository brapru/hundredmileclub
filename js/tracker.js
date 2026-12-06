// The main tracker page (index.html).

import { loadTheme, watchPeople, monthLabel, keepParamsOnLinks, showPage } from "./core.js";
import { clamp, formatMiles, escapeHtml } from "./util.js";

const $ = (id) => document.getElementById(id);

/* ---------- Built-in pieces a theme can replace ---------- */

const RADIUS = 60;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Default card: a progress ring toward the theme's per-person goal.
function ringCard(person, theme) {
  const goal = theme.goal;
  const miles = person.miles;
  const percent = clamp((miles / goal) * 100, 0, 100);
  const dashOffset = CIRCUMFERENCE - (percent / 100) * CIRCUMFERENCE;
  const complete = miles >= goal;

  return `
    <div class="name">${escapeHtml(person.name)}</div>
    <div class="progress-wrap">
      <svg class="progress-ring" viewBox="0 0 150 150" aria-hidden="true">
        <circle class="bg" cx="75" cy="75" r="${RADIUS}"></circle>
        <circle class="value" cx="75" cy="75" r="${RADIUS}"
          stroke-dasharray="${CIRCUMFERENCE}" stroke-dashoffset="${dashOffset}"></circle>
      </svg>
      <div class="progress-text">
        <div class="miles">${formatMiles(miles)}</div>
        <div class="label">/ ${goal} miles</div>
      </div>
    </div>
    <div class="status">
      ${complete ? "<strong>Completed!</strong>" : `<strong>${formatMiles(Math.max(goal - miles, 0))}</strong> miles to go`}
    </div>
    ${person.inspiredBy ? `
      <div class="inspired">
        <a href="${escapeHtml(person.inspiredBy)}" target="_blank" rel="noopener noreferrer">
          ${complete ? "<strong>Earned</strong>" : "Inspired By"}
        </a>
      </div>` : ""}`;
}

function defaultSummary({ total, count }, theme) {
  return [
    { label: "Total Combined", value: `${formatMiles(total)} miles` },
    { label: "Participants", value: count },
    { label: "Goal", value: `${theme.goal} miles each` }
  ];
}

/* ---------- Page ---------- */

try {
  const theme = await loadTheme();

  document.title = theme.title;
  $("hero").innerHTML = `${theme.header}<p class="date">${monthLabel}</p>`;
  $("updateTop").innerHTML = $("updateBottom").innerHTML = theme.updateLabel || "Update your miles";
  $("peopleTitle").innerHTML = theme.peopleTitle || "";
  keepParamsOnLinks();

  // Only some months have a scene (December's map). Others just show the cards.
  const scene = theme.mountScene ? theme.mountScene($("scene"), theme.goal) : null;

  const renderCard = theme.renderCard || ringCard;
  const summaryCells = theme.summary || defaultSummary;

  watchPeople((people) => {
    const total = people.reduce((sum, person) => sum + person.miles, 0);

    $("trackerGrid").innerHTML = people
      .map((person) => `<div class="card">${renderCard(person, theme)}</div>`)
      .join("");

    $("summary").innerHTML = summaryCells({ total, count: people.length }, theme)
      .map((cell) => `
        <div class="cell">
          ${cell.icon || ""}
          <span class="label">${cell.label}</span>
          <strong>${cell.value}</strong>
        </div>`)
      .join("");

    $("errorBox").innerHTML = "";
    if (scene) scene.update(total, people);
  }, (error) => {
    $("errorBox").innerHTML = `<div class="error">${escapeHtml(error.message)}</div>`;
  });
} catch (error) {
  showPage();
  $("errorBox").innerHTML = `<div class="error">Couldn't load the page: ${escapeHtml(error.message)}</div>`;
  throw error;
}
