# Maintaining the Lab Resource Atlas

The atlas on stpln.se is a small loader in a Squarespace Code Block. It pulls
`atlas.js`, `atlas.css` and `data/*.json` from this repository via GitHub Pages,
so changes here go live within minutes without touching Squarespace.

## Files
- `data/resources.json` – one object per resource: name, level (Malmö, Skåne, Sweden, Nordic, EU, International), org (organisation type), types[], fields[], audience[], when, url, desc, general (true = not culture-specific).
- `data/deadlines.json` – `{date, label, url, level}` for the "Current opportunities" list. `level` is one of Malmö, Skåne, Sweden, Nordic, EU, International, so the list can follow the level switch (Creative Europe calls count as EU, Konstnärsnämnden as Sweden).
- `data/meta.json` – `updated` date shown on the page and a short note.
- `atlas.js`, `atlas.css` – the design. Edit these for design changes.
- `reports/links.md` – written every Monday by the link check workflow.

## Update routine (every other week)
1. Read `reports/links.md`. Status 403, 429 or 0 usually means the site blocks robots, not that the link is dead: open those by hand (web fetch or a browser) before changing anything. Fix or remove links that are really gone (404, 410, parked domains); follow redirects.
2. Drop past deadlines; add newly announced dates for listed funders.
3. Check that each resource is still active and culture-oriented.
4. Add new resources, including suggestions sent to lab@stpln.se.
5. Set `meta.json.updated` to today and describe the changes in `note`.
6. Commit with a changelog in the message.

## Rules
- Every resource must serve the cultural and creative sector. General sources only with `general: true` and their culture strand in the description.
- Never publish personal email addresses; use lab@stpln.se.

## Design history
- 24 Dec 2026: switched to the index design (built in `preview-2/`). The previous design is kept in `legacy-2026-12/` (open `/legacy-2026-12/`). To roll back, copy `legacy-2026-12/atlas.js` and `atlas.css` over the root files.
