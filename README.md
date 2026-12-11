# Lokesh Kanna Rajaram · Portfolio

An interactive Three.js workspace and a recruiter-friendly portfolio for applied AI, machine learning, data engineering and analytics. The live portfolio is published under the repository’s GitHub Pages path. [Live portfolio](https://lokeshkanna7.github.io/Lokesh-kanna-rajaram/)

## Preview

[Desktop 3D](docs/screenshots/3d-desktop.jpg) · [Mobile 3D](docs/screenshots/3d-mobile.jpg) · [Desktop Quick View](docs/screenshots/quick-desktop.jpg) · [Mobile Quick View](docs/screenshots/quick-mobile.jpg)

![Desktop 3D workspace with project billboards and a rolling Earth](docs/screenshots/3d-desktop.jpg)

Roll the globe with WASD, arrow keys or the on-screen directional controls. Select a billboard or a station link to inspect a project. Reset restores the globe and camera. Quick View includes the complete project gallery, credentials, work history, contact links and the résumé. Reduced-motion visitors and browsers without WebGL start with Quick View.

## Architecture

```mermaid
flowchart LR
  Data["Profile and project data"] --> Static["Vite-rendered HTML"]
  Data --> WebGL["Lazy Three.js workspace"]
  Static --> Quick["Quick View and deep links"]
  WebGL --> Dialogs["Project panels"]
  Input["Keyboard and touch"] --> Physics["Fixed-step rolling simulation"]
  Physics --> WebGL
```

- `src/profile.js` contains profile, work, education, credentials and featured project detail. `src/catalog.js` contains the migrated project catalogue and skill groups.
- `src/markup.js` generates static content and reusable panel markup. `src/main.js` handles navigation, search, dialog focus and the pressure demo.
- `src/world.js` handles geometry, lighting, picking, camera, rendering lifecycle and fallback. `src/physics.js` integrates drag, bounded movement and velocity response on a flat surface.
- `public/assets/` contains the versioned public résumé and site assets. `docs/` contains planning, review and maintenance material. `tests/` covers the production artifact.

## Develop locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npx playwright install chromium
npm test
npm run preview
```

The development server serves the root by default. The built preview uses `/Lokesh-kanna-rajaram/`. Append `?view=quick` to inspect the lightweight mode. To test with a locally installed Chromium, set `PORTFOLIO_CHROMIUM` to its executable path.

## Customize and deploy

See the [maintenance guide](docs/maintenance.md) for editing content, replacing the résumé, setting up Pages after approval and reverting a release. Build, lint and browser tests run on pull requests. The deployment job requires the repository variable `PAGES_DEPLOY_ENABLED=true` and targets the `github-pages` environment.

If WebGL fails or the context is lost, Quick View takes over. A missing globe texture uses a solid-color material. Use the repository subdirectory when inspecting the production preview and verify capitalization for new asset names.

## Verification and attribution

[Quality report](docs/quality-report.md) · [Reference and baseline audit](docs/repository-audit.md) · [GitHub repository audit](docs/github-repository-audit.md) · [Asset inventory](docs/asset-license-inventory.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)
