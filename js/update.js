// The "update your miles" page (update.html).

import { loadTheme, watchPeople, saveMiles, monthLabel, keepParamsOnLinks, showPage } from "./core.js";
import { formatMiles, escapeHtml } from "./util.js";

const $ = (id) => document.getElementById(id);

const peopleGrid = $("peopleGrid");
const pageError = $("pageError");
const currentMiles = new Map(); // person id -> miles this month

function showPageError(message) {
  pageError.textContent = message;
  pageError.style.display = "block";
}

function setMessage(personId, type, text) {
  const message = $(`message-${personId}`);
  if (!message) return;
  message.className = type ? `message ${type}` : "message";
  message.textContent = text;
}

try {
  const theme = await loadTheme();

  document.title = theme.updateTitle || "Update Your Miles";
  $("hero").innerHTML = `${theme.updateHeader || theme.header}<p class="date">${monthLabel}</p>`;
  $("notice").innerHTML = theme.updateNotice ||
    "This page sets your <strong>total miles for the month</strong> directly. If you ran or walked, " +
    "do the math on your side and enter your updated total here.";
  $("backTop").innerHTML = $("backBottom").innerHTML = theme.backLabel || "Back to tracker";
  keepParamsOnLinks();

  const currentTotal = theme.currentTotal ||
    ((miles) => `Current total: <strong>${formatMiles(miles)}</strong> / ${theme.goal} miles`);

  watchPeople((people) => {
    currentMiles.clear();
    peopleGrid.innerHTML = people.map((person) => {
      currentMiles.set(person.id, person.miles);
      const id = escapeHtml(person.id);
      return `
        <div class="card">
          <h2>${escapeHtml(person.name)}</h2>
          <div class="current-total">${currentTotal(person.miles)}</div>

          <label for="total-${id}">New total miles</label>
          <input id="total-${id}" type="number" step="0.01" min="0" inputmode="decimal"
            value="${person.miles}" placeholder="${formatMiles(person.miles)}" />

          <button type="button" data-person-id="${id}">Update Miles</button>
          <div id="message-${id}" class="message"></div>
        </div>`;
    }).join("");
    pageError.style.display = "none";
  }, (error) => showPageError(error.message));

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-person-id]");
    if (!button) return;

    const personId = button.dataset.personId;
    const newTotal = Number($(`total-${personId}`).value);
    setMessage(personId, "", "");

    if (!Number.isFinite(newTotal) || newTotal < 0) {
      setMessage(personId, "error", "Please enter a valid total of 0 or more.");
      return;
    }

    const rounded = Math.round(newTotal * 100) / 100;
    const before = Math.round((currentMiles.get(personId) || 0) * 100) / 100;
    if (rounded === before) {
      setMessage(personId, "info", "No change detected.");
      return;
    }

    button.disabled = true;
    button.textContent = "Submitting...";
    setMessage(personId, "info", "Submitting update...");

    try {
      // Saving re-renders the cards, so the message goes onto the fresh card afterwards.
      await saveMiles(personId, rounded);
      setMessage(personId, "success", `Updated total to ${formatMiles(rounded)} miles.`);
    } catch (error) {
      setMessage(personId, "error", error.message || "Update failed.");
      button.disabled = false;
      button.textContent = "Update Miles";
    }
  });
} catch (error) {
  showPage();
  showPageError(`Couldn't load the page: ${error.message}`);
  throw error;
}
