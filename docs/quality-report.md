# Cinematic portfolio verification

## Executive summary

The cinematic design starts on feature/cinematic-portfolio from published main commit 096c76384c4cf81d4f0fa2f2295debba681b098f. It migrates 14 existing projects and adds one case study drawn from published research experience. The current portrait, public résumé and original project references are preserved. The previous globe work exists on its separate review branch.

## Reference and visual comparison

The editorial outlined serif introduction, bold name, orange action color, fixed navigation, scroll-driven media, pointer tilt and project rows follow the cinematic reference. The redesigned hero uses original copper-and-graphite artwork and a six-second, 864 × 576 WebM camera push. Desktop scroll seeks within the hero, with a responsive poster on mobile and for reduced motion. The body uses original professional content, semantic project routes and quiet editorial transitions. No reference-owner imagery, personal text, analytics or admin code is distributed. Desktop, tablet and mobile reference captures and before-and-after comparisons are included in the separate review package. [New screenshots](screenshots/)

## Architecture and changes

| Paths | Role |
| --- | --- |
| src/render.js, scripts/pages.mjs, vite.config.js | Pre-render homepage, archive and direct case-study routes with metadata and sitemap |
| src/profile.js, src/editorial.js, src/catalog.js | Shared, verified professional and project content |
| src/main.js, src/styles.css | Motion, media lifecycle, responsive layout, mobile dialog, filtering and calculator |
| public/assets, public/licenses | Original cinematic files, migrated assets and licenses |
| tests, .github/workflows/pages.yml | Browser verification and gated static Pages release |
| README.md, docs, AGENTS.md | Audit, design references, maintenance and verification |

The audited Next 15.5.18 reference uses multiple animation frameworks and server-dependent services. Vite retains the existing tested Pages pipeline, builds 17 static routes, and delivers the enhancements as a roughly 4.7 kB minified script. The published path remains /Lokesh-kanna-rajaram/.

## Tests and security

- ESLint, production build and all 15 Chromium Playwright tests passed. The suite checks seven viewport widths from 360px to 1920px, trackable desktop scrubbing, tilt, menu focus and Escape, filters with browser history, case-study refresh, no-JavaScript content, PDF and contact targets, reduced motion, missing media recovery, the pressure calculator and all 17 sitemap routes.
- The initial automated accessibility run flagged the wordmark name. Removing the redundant label corrected the issue. The final configured WCAG 2.2 A/AA axe scan passed on the homepage.
- npm audit reported zero known vulnerabilities. The deployed website uses local static data and sends no portfolio analytics. Upstream authentication, email, analytics and database integrations are excluded. Project links can lead to separate external services.
- The current public résumé is byte-identical to the migrated file and remains available under its previous root filename.

## Performance baseline before the winter effects

Lighthouse 13.8.0 ran against local production output with simulated throttling, once using the mobile profile and once using the desktop preset.

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 98 | 100 |
| Accessibility | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 1.5 s | 0.5 s |
| First Contentful Paint | 0.8 s | 0.3 s |
| Cumulative Layout Shift | 0.001 | 0.002 |
| Total Blocking Time | 170 ms | 0 ms |
| Transfer | 188 KiB | 1,118 KiB |

The desktop transfer includes the 856 KiB scroll-scrubbed clip. The mobile profile uses the 33 KiB responsive poster. There is no field INP sample. Native mobile/Safari, screen-reader sessions, sustained memory profiling and real-world media decode remain unverified.

## GitHub and release

The separate package contains the revised copper-accent profile draft, banner, audited pin recommendations and six proposed project README updates. The public profile and project repositories retain their current versions. Review the preview and draft PR. Once approved, switch Pages to GitHub Actions, enable the deployment variable and merge the approved branch. Follow the release and rollback steps in [the maintenance guide](maintenance.md).
