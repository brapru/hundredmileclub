# hundredmileclub

Tracker for mileage

## How it's organised

- `index.html`, `update.html` — page skeletons only.
- `css/base.css` — shared layout. Colours and fonts are variables that themes override.
- `js/core.js` — picks the month and its theme, reads and writes miles in Firebase.
- `js/tracker.js`, `js/update.js` — the two pages.
- `themes/index.js` — the list of themes and which month uses which.
- `themes/<name>/` — one folder per theme.

## Months and miles

Miles are stored per person per month (`people/{id}/monthly/2027-01`), so every
month starts at zero on its own and earlier months are kept.

## Adding a month's theme

1. Copy `themes/default/` (per-person goal) or `themes/christmas/` (shared goal with a scene) to `themes/<name>/`.
2. Edit its `theme.js`: title, header, goal, colours (`theme.css`), icons.
3. Add it to `THEMES` and to `BY_MONTH` in `themes/index.js`.

Months without a theme use `default`.

## Previewing locally

Run `python3 -m http.server` in this folder and open http://localhost:8000.

- `?theme=christmas` — show a theme regardless of the date.
- `?month=2027-02` — pretend it is that month (its theme and its miles). Saving on
  the update page writes real data for that month.
