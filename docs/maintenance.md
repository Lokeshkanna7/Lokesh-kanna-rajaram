# Maintenance and deployment

| Update | Location and method |
| --- | --- |
| Portfolio biography, social links and contact | Update src/profile.js. Keep links and public claims verifiable. |
| Experience, education and credentials | Edit the arrays in src/profile.js. Identify volunteer research and academic work accurately. |
| Skills | Update the expertise categories and technology lists in src/editorial.js. |
| Projects or research | Add or edit an entry in src/catalog.js and provide featured details in src/profile.js or src/editorial.js. Use a stable slug, record architecture and evidence, and set a category and cover. The page generator handles the route and sitemap. |
| Portrait | Resize and optimize the existing or approved portrait to WebP. Update the profile asset path. |
| Resume | Replace the active PDF and the legacy public filename copy with the newly approved PDF. Confirm both respond as PDFs. |
| Colors and typography | Edit CSS design tokens and Fontsource imports in src/styles.css. Re-run contrast checks. |
| Cinematic media | Replace desktop and phone posters and the short WebM. Keep the video’s first frame near the poster and use a short keyframe interval to support seeking. Change these paths in src/render.js and scrub timing in src/main.js. |
| Published technical writing | Add a verified writing route through scripts/pages.mjs and src/render.js, and register its route in src/render.js. Link it from the relevant project or research section. |
| Preview | Run npm run dev for edits. Use npm run build and npm run preview to verify production routes under /Lokesh-kanna-rajaram/. |

## After approving the release

The original production site uses the main branch and its root directory. Keep the cinematic PR in review until the cutover is approved. Then in **Settings → Pages → Build and deployment**, select **GitHub Actions**. Under **Settings → Secrets and variables → Actions → Variables**, set **PAGES_DEPLOY_ENABLED** to **true**. Configure an environment reviewer for **github-pages** if available. Mark the approved PR ready, merge, and verify the workflow and production pages. Check the homepage, a direct case-study URL, archive filters and the résumé.

## Rollback

Unset the deployment gate while preparing recovery. Revert the unwanted merge via a PR and deploy a verified build. To recover the original legacy site, restore the original public files from commit 096c763 in a reviewed PR, then select **Deploy from a branch**, **main**, and **/(root)** in Pages. Verify the published site after the rollback completes.

### Release through the current branch-based Pages source

When Pages is configured to publish from `main` at `/(root)`, include the production build in the release PR. Run `npm ci` and `npm run build`, then copy the contents of `dist/` into the repository root. Keep `.nojekyll` and stage the generated case pages with `git add -f work/`. Review the build files, leave the original source in `src/` and `public/`, and verify the homepage and a case URL after GitHub Pages finishes publishing. Reverting that release merge restores the previous Pages content.
