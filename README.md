# Lokesh Kanna Rajaram · Cinematic Portfolio

A scroll-driven portfolio for applied AI, machine learning, data engineering, and analytics. The homepage pairs an original copper-and-graphite sequence with editorial type, professional background, and selected work. A filterable archive leads to individually rendered project and research pages. [Production site](https://lokeshkanna7.github.io/Lokesh-kanna-rajaram/)

[Desktop](docs/screenshots/home-desktop.jpg) · [Mobile](docs/screenshots/home-mobile.jpg) · [Selected work](docs/screenshots/selected-work.jpg) · [Case study](docs/screenshots/case-study.jpg)

![Desktop homepage with a dark computing landscape and oversized introduction](docs/screenshots/home-desktop.jpg)

## How a project reaches a reader

```mermaid
flowchart LR
 A[Profile and project catalog] --> B[Page generation]
 E[Editorial copy] --> B
 B --> C[Static HTML]
 C --> D[Browser]
 F[Client scripts and styles] --> D
 G[Playwright] --> D
```

Follow a project from `src/catalog.js` through `scripts/pages.mjs` and `src/render.js`. Test a direct URL with JavaScript disabled, then enable scripts and check keyboard navigation and reduced motion. This catches failures that client-side navigation can hide.

On Node 24 the lint and production build commands succeeded. All 19 browser checks passed with `PORTFOLIO_CHROMIUM=/usr/bin/chromium npm test` on Linux. This checks the local build. Deployment requires a separate release decision.

## Architecture

Vite builds stable HTML for the homepage, archive and project pages. Native links and scrolling preserve browser navigation. A small JavaScript module adds the mobile menu, filters, video scrubbing, tilt and scroll reveals. The original still provides a responsive poster for mobile, reduced motion, blocked media and data-saving mode. No runtime backend or account is needed.

- `src/profile.js`, `src/catalog.js` and `src/editorial.js` hold professional content and project evidence.
- `src/render.js` renders accessible HTML. `scripts/pages.mjs` generates project pages and sitemap routes.
- `src/main.js` handles browser interactions. `src/styles.css` defines responsive layout and motion.
- `public/assets/` holds locally delivered artwork, portraits, project covers and résumé.
- `tests/` validates the built site under the real GitHub Pages path.

## Local setup

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npx playwright install chromium
npm test
npm run preview
```

Development serves `/`. The production preview and GitHub Pages artifact use `/Lokesh-kanna-rajaram/`. Set `PORTFOLIO_CHROMIUM` to an existing Chromium binary for local tests if desired.

## Maintenance and attribution

See the [maintenance guide](docs/maintenance.md) for content, fonts, cinematic media, publication and rollback. Use the Pages approval gate before switching the legacy production source to GitHub Actions.

The editorial composition, scroll-mapped visual and card interactions adapt patterns from Sarang’s MIT-licensed cinematic portfolio template. The notice is redistributed in [public/licenses/Sarang-MIT.txt](public/licenses/Sarang-MIT.txt). The portfolio uses original media and the owner’s existing professional assets. [Reference source](https://github.com/5araang/Nextjs-cinematic-portfolio) · [Asset licensing](docs/asset-license-inventory.md) · [Quality report](docs/quality-report.md)

[Lokesh Kanna Rajaram](https://github.com/Lokeshkanna7) · [LinkedIn](https://www.linkedin.com/in/lokeshkannarajaram/) · [Portfolio](https://lokeshkanna7.github.io/Lokesh-kanna-rajaram/)
