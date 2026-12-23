# Laskai Viktor

[Visit the site](https://ldaniel2726.github.io/laskai-viktor/) · [Watch a live set](https://ldaniel2726.github.io/laskai-viktor/#videos) · [Browse the gallery](https://ldaniel2726.github.io/laskai-viktor/#photos)

A single-page artist site for Hungarian DJ and producer Laskai Viktor. Visitors can watch live sets and music videos, browse photos, read his biography [in English](https://ldaniel2726.github.io/laskai-viktor/?lang=en) or Hungarian and find booking details.

## Local preview

From the repository root, start a static server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). The CSS and Splide assets are checked in. After changing utility classes run `npm ci && npm run build` and commit the regenerated stylesheet. Run `npx playwright install chromium` and `npm test` for the offline browser checks.

## Editing the site

- Update the menu, embeds, biography and contact details in [index.html](index.html).
- Add gallery images to [imgs](imgs/) and a matching slide to the Splide list.
- Keep the existing section IDs so links to videos, photos, the biography and contact details keep working.

GitHub Pages serves the root of the main branch and enforces HTTPS.
