# Gaurav Shahaji Patil — Portfolio v2

A responsive, static portfolio website for GitHub Pages. Built with HTML, CSS and vanilla JavaScript.

## Features
- Premium dark interface with CSS 3D cube, floating glass cards and subtle pointer tilt.
- Responsive desktop, tablet and mobile layouts.
- Skills and project cards generated from `portfolio-data.js`.
- On-page content editor to add/remove projects and skills and update contact/resume links.
- Export updated `portfolio-data.js` for publishing.
- No build step, package manager, API key or backend required.

## Run locally
Open `index.html` in a browser. For best results, use VS Code Live Server.

## Publish / update on GitHub Pages
1. Extract this ZIP.
2. Open your repository: `https://github.com/gauravshahajipatil/gaurav-portfolio`.
3. Upload the **contents** of this folder to the repository root (same level as README.md). Overwrite `index.html`, `styles.css`, `app.js`, and `portfolio-data.js` when GitHub asks.
4. Keep GitHub Pages configured as `main` branch and `/ (root)`.
5. Commit changes and wait for the Pages deployment to finish.

## Add projects and skills
1. Open the deployed site and click **Edit portfolio** at the bottom-right.
2. Add/remove projects and skills. Update email, LinkedIn, GitHub and resume path.
3. Click **Export updated portfolio-data.js**.
4. Downloaded file will be named `portfolio-data.js`.
5. Upload that file to the repository root and commit. The public website then shows the new content.

The editor saves a draft in the current browser only. Export and commit the generated file to publish changes for everyone. It does not write to GitHub automatically and does not expose a GitHub token.

## Add your resume PDF
1. Put your PDF in the `assets` folder and name it `resume.pdf`.
2. Upload `assets/resume.pdf` to the repository's `assets` folder on GitHub.
3. In Edit portfolio → Profile & resume, set the resume path to `assets/resume.pdf`.
4. Export `portfolio-data.js`, upload it to the repository root and commit.

## Important
- The content editor is intentionally local-only. GitHub Pages is static hosting, so it cannot securely save changes directly to GitHub without a backend/authentication service.
- Do not add secrets, API keys, passwords or private documents.
- Keep project descriptions truthful. Label work as prototype, research or in-development until it is tested and demonstrable.
- Replace placeholder contact details before sending this link to recruiters.
