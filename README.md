# Personal research website

The live portfolio is built from [personal-site](personal-site/). The original al-folio starter files at the repository root are kept for reference. Only the contents of `personal-site/dist` are published by the [Pages workflow](.github/workflows/jekyll.yml).

## Local preview

```sh
cd personal-site
npm ci
npm run dev
```

## Editing the site

- `src/main.jsx` contains the biography, lab experience, navigation and education.
- `src/work.js` holds project descriptions, figures and links. Keep the project IDs stable so existing section links continue to work.
- `src/links.json` contains the public contact details, repository links and paths to the original project visuals.
- `public/work/` contains demos, Figma exports, figures and slides from the linked team and individual projects. Their original authors and teams retain credit.
- `public/cv/` holds the public CV. To regenerate it from this directory, run `python3 scripts/build_cv_pdf.py` with ReportLab installed.

Run `npm run build` and `npm run preview` in `personal-site` to check the production build. GitHub Pages uses the build from the main branch.
