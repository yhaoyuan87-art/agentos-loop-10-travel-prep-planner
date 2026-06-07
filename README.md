# AgentOS Loop 10 Travel Prep Planner

Created by Agent OS.

## Static Launch

Open `index.html` directly in a browser. The app is a static HTML/CSS/JavaScript workbench with no install step, build step, server, package manager, or network dependency.

## Review Evidence

- Seed data: `app.js` defines 12 unique travel prep records for a Tokyo trip. Each record includes name, category, trip condition, urgency, status, packing location, summary, reason/risk note, and next prep action.
- Initial state: opening `index.html` shows all 12 items, 7 items needing action or not started, and 5 ready items. The default detail panel selects `Passport and entry documents`.
- Filters: category, urgency, status, and trip condition options are derived from the seed data. Example check: choose `Documents`, `Critical`, `Ready`, and `International entry` to narrow the list to `Customs address card`.
- Search: the search box covers names, categories, trip conditions, packing locations, risk notes, and next actions. Placeholder terms are reproducible: `passport`, `rainy`, `adapter`, and `medication` each return matching visible items.
- Combined search and filters: search `arrival` with status `Ready` to show `Yen arrival envelope` and other ready arrival matches while keeping the live count updated.
- Detail view: clicking or tabbing to a prep card and pressing Enter updates the selected detail panel with the item's trip condition, packing location, reason/risk note, and next prep action.
- Empty state: search for a term such as `snowboard` to show `No matching prep items`, the recovery copy, and the empty-state `Reset view` button.
- Reset: after any search or filter, `Reset view` clears the controls, restores all 12 records, returns the selected detail to `Passport and entry documents`, and moves keyboard focus back to search.
- Keyboard focus: Tab reaches the skip link, search, selects, reset button, item cards, and empty-state reset. Focus is visible through the shared `:focus-visible` styling and card-specific focus styling in `styles.css`.
- Mobile and desktop layout: desktop uses a filter panel, summary strip, list, and sticky detail column. At widths below 900px the detail panel stacks under the list, and below 640px filters and summary cards become single-column.

## Eval

- Local syntax check: `node --check app.js`
- Agent OS Eval: run the platform Eval for this task after the README update. The local `.agent/eval-checklist.md` tracks lint, typecheck, unit test, and build gates; this static repo does not define package scripts or a package manifest.

## Known Limitations

- Version 1 uses local seed data only.
- Excluded from v1: persistence, booking APIs, maps, weather APIs, collaboration, accounts, imports, exports, backend routes, cloud sync, payments, notifications, and live integrations.
