# Portfolio 2.0 verification report

## A. Executive summary

The feature branch adds a spatial portfolio with six selectable stations and a static Quick View covering the 14 projects from the current site, experience, research, education, certifications and contact. It uses the existing public résumé byte-for-byte. Main was verified at the original commit 096c763 and Pages still uses the legacy main-root source.

## B. Reference fidelity

Both sites use a bounded perspective floor, rolling Earth, offset camera, raised billboards, ground markings, stars, a flare and directional lighting. The new world uses a smaller exhibit floor, a navy theme, original technical artwork and a different station arrangement. A ringed planet replaces the floating prop. The project rail and Quick View provide direct navigation independently of 3D movement. Particle density and lighting effects differ. Source and visual effects were implemented independently. Reference screenshots are in the separate review package.

## C. Technical decisions

Vanilla JavaScript, Vite 8, Three.js WebGL and a custom fixed-step rolling simulation. The player has inertial acceleration, drag, boundary response and rotation tied to distance traveled. The renderer uses lazy loading, adaptive resolution, a static shadow map, a moving contact shadow, an idle loop that sleeps, visibility pausing and context-loss fallback. Quick View ships as HTML and loads without importing Three.js. GitHub Actions targets the Vite dist artifact at /Lokesh-kanna-rajaram/ with an explicit repository deployment gate.

## D. Files modified or added

| Paths | Change and purpose |
| --- | --- |
| index.html, src/markup.js, src/main.js, src/styles.css | SEO shell, static portfolio, navigation, dialogs, project search, calculator and responsive UI |
| src/world.js, src/physics.js, src/art.js | Interactive scene, movement, camera, picking and visual parameters |
| src/profile.js, src/catalog.js, public/assets/ | Shared public content, portraits, résumé and optimized visual assets |
| vite.config.js, package.json, package-lock.json | Build, dependencies and repository base path |
| tests/portfolio.spec.js, playwright.config.js, eslint.config.js | Browser, accessibility, physics and lint checks |
| .github/workflows/pages.yml | Verification, Pages artifact and gated release |
| README.md, AGENTS.md, docs/, THIRD_PARTY_NOTICES.md | Maintenance, audits, verification, screenshots and attribution |

## E. Testing results

- ESLint, production build and 15 Playwright tests passed on Node 24 with headless Chromium and SwiftShader. Tests exercised 360, 390, 768, 1024, 1440 and 1920px viewports without horizontal overflow in either mode.
- Covered WebGL startup, keyboard and touch motion, boundary integration, mouse picking and hover, reset, dialogs and focus return, project anchors, category/search UI, pressure controls, résumé PDF response, return to 3D, reduced-motion startup, no-JavaScript rendering, missing decorative texture and context-loss fallback. The billboard test checked for browser errors and HTTP failures.
- Both views returned zero axe violations under the configured WCAG 2.2 A/AA rules. Manual checks used keyboard and touch emulation. Screen-reader research and physical-device compatibility remain unverified.
- Direct GitHub project and methodology links returned HTTP 200. Kaggle and LeetCode responded to GET/HEAD respectively. LinkedIn rejected automated requests. The ClauseBreaker demo redirected to Streamlit authentication. The links retain the verified source URLs.
- npm audit reported zero known vulnerabilities in the lockfile. No paid service, credential or backend is required to serve the portfolio. A project demo may have separate provider requirements.
- Desktop and mobile captures for the original and upgraded portfolio are in [screenshots](screenshots/). The reference desktop and mobile captures used the checked-in bundle through a local static server.

### Quick View Lighthouse

One final Lighthouse 13.8.0 run against local production output used emulated mobile and simulated throttling. These scores measure that run.

| Metric | Result |
| --- | ---: |
| Performance | 100 |
| Accessibility | 100 |
| SEO | 100 |
| First Contentful Paint | 0.8 s |
| Largest Contentful Paint | 0.8 s |
| Total Blocking Time | 80 ms |
| Cumulative Layout Shift | 0 |
| Transferred data | 130 KiB |

### World render measurements

Headless Chromium with SwiftShader, local production server, software graphics, and sustained forward input across a roughly 3.5-second sample. Desktop 1440 × 900 measured 8.3 rendered frames/s and 1.82 s first contentful paint. Mobile emulation at 390 × 844 measured 29.7 frames/s and 1.02 s first contentful paint. Desktop fell below target, mobile was near target. Hardware-accelerated desktop and physical mobile device rates remain unmeasured.

Vite emitted a size warning for the 564 kB minified world chunk (141 kB gzip). The Quick View path skips that chunk. The fallback remains available on low-performance systems.

## F. GitHub improvements

The draft pull request includes the portfolio code and approval-gated Pages workflow. A separate package contains a profile README and banner, plus six project README proposals. The existing GitHub profile, project repositories and pins were left as published. [Repository audit and pinning order](github-repository-audit.md) · [Draft pull request](https://github.com/Lokeshkanna7/Lokesh-kanna-rajaram/pull/1)

## G. Remaining limitations

The physics model covers a flat exhibit plane and perimeter. Billboards are selectable and do not obstruct travel. StockScope's public repository contains a title and license, so the project is presented as in development and résumé results are not treated as independently reproducible. Third-party demo access, native browser and assistive-technology compatibility, and sustained resource behavior on physical devices require follow-up measurement.

## H. Review, approval and deployment

Review the private preview and the draft pull request. Approve the release before switching Pages from legacy main-root publishing to GitHub Actions. Set the deployment variable and any environment reviewer protections, merge the approved PR, and verify deployment in Actions. The [maintenance guide](maintenance.md) gives the exact settings and rollback steps.
