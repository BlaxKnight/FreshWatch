# FreshWatch

**Student:** Mohammad Amin Mirzaee — **Student ID:** 04121129705027
**Course project 2:** from Demo to MVP (version 1.1)

FreshWatch is a simple web app that tracks the expiry dates of food in your fridge, so you use it in time instead of throwing it away.

## Problem and users
Food is often forgotten until it spoils, which wastes money and food. Families, students sharing a fridge and busy people face this most.

## MVP features (all working)
- Add, **edit** and remove items: name, category, quantity, expiry date
- Input validation with clear messages (empty name, bad quantity or date, duplicates)
- Status colors: fresh, expiring soon, expired; **configurable warning period**
- Dashboard with counters and a "Needs attention" list
- Filter by status and category, search by name
- "Used it" / "Throw away" with a **History** page showing the percentage of food used in time
- **Backup:** export and import data as JSON; delete-all with confirmation
- Data saved in the browser; corrupted saved data does not crash the app
- **Quick add:** tap a common food (Milk, Eggs, Chicken...) to fill in name, category and expiry; quick-date buttons
- **Undo** after using, throwing away or deleting an item
- **Installable app (PWA)** that also works offline
- **Daily reminder** notification for expiring items (when the app is open or installed)
- **English and Persian (right-to-left)** interface; **light / dark / automatic** theme
- Responsive layout with a **bottom tab bar** on phones

## Technologies
JavaScript, React 18, Vite, CSS, browser localStorage, service worker (PWA), Notification API, Node.js built-in test runner.

## Run it
Requires Node.js 18 or newer (20+ recommended).

```bash
npm install
npm run dev      # open http://localhost:5173
npm test         # run the automated tests (22 tests)
npm run build    # production build in dist/
```

## Publish it (gives you the "MVP Link")
`npm run build` creates a static `dist/` folder. Upload it to any static host, for example **Netlify** (drag and drop `dist/` at app.netlify.com/drop) or **GitHub Pages**. The app works from any sub-folder. Hosting over https is needed for installation and offline mode.

## Quick demo
1. Dashboard → **Load sample data** (or Settings → **Import data** → `demo/sample-backup.json`).
2. Add Item → tap a common food chip, try an empty name to see validation, then add "Butter".
3. My Fridge → filter, search, **Edit**, **Used it** / **Throw away** (then **Undo**).
4. History → see the percentage. Settings → warning period, reminders, language (فارسی), theme, export a backup.

Full script: [`demo/demo-script.md`](demo/demo-script.md)

## Screenshots
See [`designs/ui-designs/`](designs/ui-designs/).

## Links
- **MVP link:** (add the deployed URL, or write "run locally with npm run dev")
- **Presentation video (5–10 min):** (add link)

## Documentation
| File | Content |
|------|---------|
| [`docs/architecture.pdf`](docs/architecture.pdf) | Technical documentation: project review, MVP plan, architecture, how to run |
| [`docs/test-report.pdf`](docs/test-report.pdf) | Test cases, results, bugs and fixes, user testing |
| [`docs/business-proposal.pdf`](docs/business-proposal.pdf) | Business proposal for the Science and Technology Park |
| [`docs/requirements.md`](docs/requirements.md) | Requirements |
| [`docs/initial-project/`](docs/initial-project/) | Report of project 1 (Demo) |
| [`docs/editable/`](docs/editable/) | Editable Word versions |

## Repository structure
```
freshwatch/
├── README.md
├── docs/            PDF documents, requirements, project 1 report, diagrams
├── designs/ui-designs/   screenshots of the pages
├── demo/            demo script, sample backup file
├── src/             source code (pages, components, hooks, utils, styles)
├── tests/           automated tests
├── package.json, index.html, vite.config.js
└── .gitignore
```
