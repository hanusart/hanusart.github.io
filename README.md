# Hanus landing page

Static landing page for گروه کنکور هنر هانوس, served at https://hanusart.ir from GitHub Pages.

- Next.js 14 (App Router) with `output: "export"`; no backend.
- Content lives in `data/` (`site.ts`, `people.ts`, `majors.json`, `practical-exams.json`).
- Sections are in `app/components/sections/`, shared pieces in `app/components/ui/`.
- Images are pre-sized WebP files in `public/img/`.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

Pushing to `main` builds and deploys through `.github/workflows/deploy.yml`.
