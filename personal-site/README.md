# Personal site

React and Vite source for the research portfolio. Node 22 is used in CI.

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run build
npm run preview -- --host 127.0.0.1
```

Edit the introduction, education, and lab experience in `src/main.jsx`. Work entries in `src/work.js` link to their images, protocols, and code through `src/links.json`. Each item has an address such as `#carla` or `#library`. The artwork and screens come from the projects linked on the site.

Run `python3 scripts/build_cv_pdf.py` with ReportLab installed to update the CV in `public/cv/`. Review both pages and their links after edits. `tmp/` and `screenshots/` are for local review.
