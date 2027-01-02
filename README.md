# Ahmed Saied Hawash — Professional Portfolio

A bilingual, static portfolio published with GitHub Pages.

- English: <https://ahmedsaiedhawash.github.io/>
- العربية: <https://ahmedsaiedhawash.github.io/ar.html>

## Site architecture

This project has no package manager or frontend build step. The published HTML, CSS, JavaScript, JSON, images, and CV are served directly.

| Area | Files | Responsibility |
|---|---|---|
| Main pages | `index.html`, `ar.html` | English LTR and Arabic RTL portfolio pages, including static fallback content |
| Localized content | `data-en.json`, `data-ar.json` | Page metadata, profile, experience, certifications, education, skills, projects, and contact details |
| Rendering | `renderer.js` | Loads the locale data and refreshes the static fallback content |
| Interactions | `script.js` | Navigation, scroll effects, certificate preview, and common page interactions |
| Process illustrations | `hero-scenes.js`, `hero-scenes.css` | Animated SVG process illustrations and their presentation |
| Visual system | `style.css`, `style-portfolio.css` | Base styles, responsive layout, navy-and-gold design, and direction-aware layout |
| Supporting pages | `404.html`, `privacy.html`, `privacy-ar.html`, `sitemap.html` | Error page, bilingual privacy notices, and human-readable site map |
| Search discovery | `robots.txt`, `sitemap.xml`, page metadata | Crawler rules, canonical URLs, language alternates, and image discovery |
| Quality checks | `.github/workflows/site-quality.yml`, `scripts/validate-site.mjs` | Runs structural, content, asset, localization, and stylesheet checks on pushes and pull requests |
| Experience imagery | `images/`, `EXPERIENCE-IMAGE-GUIDELINES.md` | Shared square experience photographs and separate company-logo assets |
| CV | `cv/Ahmed-Saied-Hawash-CV.pdf` | Current published CV |

## Language and layout rules

- English documents use `lang="en"` and `dir="ltr"`.
- Arabic documents use `lang="ar"` and `dir="rtl"`.
- Locale metadata in each JSON file carries the matching `lang` and `dir`; the renderer keeps the document attributes synchronized with that data.
- Shared CSS uses logical spacing such as `margin-inline` and `margin-inline-end` where placement must follow the active direction.
- Keep `data-en.json` and `data-ar.json` structurally identical. The validation script checks their shapes and each page's declared language and direction.

## Updating content

1. Update both locale JSON files when changing shared content. Keep their object and array structures identical.
2. Keep the visible static fallback in `index.html` and `ar.html` aligned with the JSON content so the site remains useful before JavaScript finishes loading.
3. Experience background photographs belong in `images/` and use the exact filenames documented in `EXPERIENCE-IMAGE-GUIDELINES.md`. Company logos remain separate image elements referenced by each experience record.
4. When adding or removing a public page, update the human-readable `sitemap.html`, the XML `sitemap.xml`, relevant canonical/hreflang metadata, and `robots.txt` only when crawler rules change.
5. When changing CSS or JavaScript, update the query-string version on the pages that load the affected asset to avoid stale browser caches.

## Local preview and validation

Run a local static server from the repository root:

```powershell
python -m http.server 8000
```

Open <http://localhost:8000/> and <http://localhost:8000/ar.html> to review both language directions.

Run the quality checks with Node.js 22 or later:

```powershell
node scripts/validate-site.mjs
```

No `npm install` or build command is required. The GitHub Actions workflow runs the same validation script for pushes and pull requests targeting `main`.

## Publishing

Merge reviewed changes into `main`. GitHub Pages serves the static site from this repository; the quality workflow validates the repository but is not a site-build step.
