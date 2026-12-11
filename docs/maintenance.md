# Maintenance and publishing

| Change | Where to edit |
| --- | --- |
| Add or update a project | Add a unique ID, category, technology and repository path to src/catalog.js. Add verified system details and a station entry in src/profile.js for a featured project. Put a cover in public/assets/projects. |
| Experience, education and skills | Update experience, education and credentials in src/profile.js. Update skill groups in src/catalog.js. Confirm dates and results against the latest public source. |
| Portrait | Optimize and save the image under public/assets, then update the portrait path in src/profile.js. |
| Resume | Save the new public PDF under public/assets/resume, update the resume path in src/profile.js and verify the format and public contact fields. Retain a previous copy in Git. |
| Change 3D signs | Update the featured project list and station layout in src/world.js together. Edit sign drawing in src/world.js and graphic functions in src/art.js. Verify both mobile and desktop. |
| Add a contact or social link | Add the new destination in src/profile.js and render it in the contact section of src/markup.js. Review published destinations before committing. |
| Change theme colors | Edit CSS tokens in src/styles.css, station accents in src/profile.js and material colors in src/world.js. Recheck focus, text contrast and legibility. |
| Update content panels | Edit projectDetails in src/markup.js. It renders the shared project content in Quick View and the dialog. |
| Check generated assets | Run npm run build and npm run preview. Open the displayed repository-path URL, navigate to a project anchor, open the résumé and inspect the network panel. |

## Deploy after approval

The existing production site uses the legacy main-branch root as the Pages source. Only merge this feature once you approve the cutover. Before merging, in **Settings → Pages → Build and deployment**, select **GitHub Actions**. Add the repository Actions variable **PAGES_DEPLOY_ENABLED** with value **true** under **Settings → Secrets and variables → Actions → Variables**. Configure a required reviewer for **Settings → Environments → github-pages** if your repository plan supports it.

Merge the approved pull request into main. Check **Actions → Verify and deploy portfolio**. Approve the deployment environment if configured. The workflow validates and uploads only dist. Confirm the production root, résumé, Quick View, texture, deep links and both view modes after the first deploy. If the preview works and deployment fails, inspect the Actions browser-test and Pages logs, then use **Run workflow** against main after fixing the problem.

## Roll back

Unset the Pages deployment variable to pause release jobs. For a previous Actions-based release, revert the unwanted merge with a new PR and redeploy a verified build from main. For the original pre-2.0 site, restore the previous main-tree content at baseline commit 096c763 via a revert PR or a controlled restore commit. After approval, select **Deploy from a branch**, **main**, and **/(root)** in Settings → Pages to republish the restored static site. Verify after the Pages build succeeds.
