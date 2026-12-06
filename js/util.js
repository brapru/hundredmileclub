// Small helpers shared by the pages and the themes. No DOM or Firebase in here.

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

// 12.50 -> "12.5", 3 -> "3"
export function formatMiles(value) {
  return Number(Number(value).toFixed(2)).toString();
}

export function escapeHtml(text) {
  return String(text ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}
