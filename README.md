# Muhammad Usama | Senior Full-Stack & AI Engineer

[Portfolio](https://muhammadusama64874.github.io/Portfolio/) · [CV](https://muhammadusama64874.github.io/Portfolio/cv.html) · [Workflow library](https://muhammadusama64874.github.io/Portfolio/n8n-hub.html)

[Applied AI](https://muhammadusama64874.github.io/Portfolio/#ai) includes [PDF search with RAG](https://muhammadusama64874.github.io/Portfolio/n8n-hub.html#vector-database-b03d8a39), [research paper analysis](https://muhammadusama64874.github.io/Portfolio/n8n-hub.html#document-analysis) and [on-device hand recognition](https://muhammadusama64874.github.io/Portfolio/#project-asl-gesture-interpreter).

The portfolio runs as a static GitHub Pages site under `/Portfolio/`. Its HTML, CSS, native JavaScript modules, photographs and fonts need no build step. Serve it over HTTP to load all modules and SVG symbols.

## Local preview

On Windows, open `Preview.cmd` with Node.js installed. Alternatively, use Node.js 24 from the project root.

```sh
node scripts/serve.mjs
```

Open http://127.0.0.1:3300/Portfolio/ and stop the server with Ctrl+C. The server only listens on the local loopback address. Set the PORT environment variable to use a different port.

## Motion and the MU mark

Drag the MU mark to turn it. Use Wireframe to see the mesh or the pause button to freeze the model. A still frame keeps the same composition when WebGL 2 is unavailable, scripts are disabled, reduced motion is requested or the browser reports data saving. Rendering stops when the mark leaves the viewport, the tab goes into the background or a dialog opens.

- `src/kinetic.js` extrudes the owner's two letterforms and dot into separate metal faces, ribs and inserts. View-space lighting responds to rotation.
- Run `node scripts/render-art.mjs` with the preview server running to refresh the static render, sharing image and favicons from the same assets. The render script uses the same browser and port settings as the motion checks.
- `src/motion.js` handles Motion transitions, the pointer and touch controls, and the optional renderer. Only the homepage loads this module.
- The compiled ES modules and library notices in `js/dist/` ship with GitHub Pages. To change them, run `npm ci` and `npm run build` after editing the source. Commit the source and compiled output together.
- To test the animation, run `npx playwright install chromium --only-shell` if needed. Start `npm run preview` in one terminal and run `npm run test:motion` in another. Set the same PORT in both terminals for a custom preview port.

## Interaction and project links

- The boxing mouse on the hero divider cycles through project shortcuts. The original sprite sheets live under `assets/mouse/`. `js/mouse.js` plays them on demand.
- `js/pointer.js` enables the custom cursor for a fine mouse pointer. It returns to the native pointer for forms, dialogs, touch and reduced motion.
- The diagrams in `js/ai-plate.js` illustrate the projects locally. The workflow viewer accepts a workflow ID in its URL fragment. Keep IDs stable so links in the CV continue to work.
- Replace placeholders with your own service credentials in your private n8n instance. Never commit a configured export.

## Editing guide

- `index.html` contains the introduction, selected projects, live links and existing contact form. The home page and `profile.html` share career and credential rendering via `js/profile-sections.js`.
- `js/data.js` contains the full portfolio archive, including staging work, practice builds and projects whose public site has gone offline. A project record counts work, not necessarily a unique client. Preserve the IDs used by incoming links such as [OVELO](https://muhammadusama64874.github.io/Portfolio/#project-ovelo-theme).
- Record a check date for each live or staging site. Keep inaccessible projects as previews when a public URL cannot be verified. Use `down` for confirmed outages. Check the page content as well as the status code. A parked domain can still return 200.
- To add a project, provide an ID, title, role, summary, category, status, verification date, technologies and image. Add an 800 × 520 WebP thumbnail in `assets/images/thumbs/` with the same base name, or set `thumb` explicitly.
- `js/cases.js` holds engineering notes for selected projects. Add the corresponding `#project-<id>` links to the featured section of `index.html`. The example in `js/booking-example.js` runs entirely in memory.
- `cv.html` and `Muhammad-Usama-CV.pdf` are the screen and PDF versions of the same résumé. Check both when updating roles or dates. Keep the email address consistent with `meta.email`.
- Review workflow exports for credentials, private hosts, contact information and run data before updating `js/workflows-data.js`. The example library displays a connected path and a full node list. Exported templates are inactive and require configuration.
- The archive preserves the local Windows XP build and Commander Safeguard web museum. Do not change their nested paths.
- Space Grotesk, Geist and Geist Mono are served locally. Their SIL Open Font License texts are in `assets/fonts/`. The Chef Academy case uses the [course photograph](https://www.chefacademyoflondon.com/wp-content/uploads/2026/05/professional-chef-course-1.webp) and [academy logo](https://www.chefacademyoflondon.com/wp-content/plugins/chef-academy-responsive-media/assets/academy-logo-320.webp) from the academy's public site.
- The portrait is the original headshot. The initials and decorative handwritten name are drawn for this site. The social preview is `assets/images/usama-preview.png`.

## Before publishing

```sh
node scripts/audit-data.mjs
node --test scripts/test-portfolio.mjs
```

Review light and dark themes, mobile navigation, direct project links, search, filters, certificates, workflow preview, CV download and keyboard focus. Never include scratch files from `.tmp/`, private source exports or client credentials in a deployment.
