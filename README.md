# ricardoarisequeira.com

My CV as release notes. Each chapter of my career is a version of Ricardo, the side projects are branches, and the release history is the navigation.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # client build, server build, then prerender every page into dist/
npm run preview  # serves dist/ at http://localhost:4173
```

## Adding a version or a branch

Everything comes from `src/content.json`.

- **A new release:** add an entry at the top of `main`, with a short `line` for the list and a `story` for the header. Every release lives at its own number (`/6.0`, `/7.0`); the previous latest gets the "older release" notice.
- **Layout:** every page has the same header (`Hero.jsx`) and search box (`Palette.jsx`). There is no top bar: the photo links home. Every page splits the box into the list (Overview, Timeline, Branches, Elsewhere) and the content: on `/` a README-style overview (`Readme.jsx`, from `overview` in content.json), on a release page the release. On phones the list becomes a sideways row of versions. The header's grey line is the version's `story` from content.json.
- **Search:** matches names and every word of the notes (`src/search.js`), so "kubernetes" finds the version that used it. While searching, the list filters, the release on the right shows the best match with the words highlighted, and the search stays as you open results. ⌘K, Ctrl+K or `/` jump to it.
- **A new branch:** add an entry to `branches` with `forkedFrom` set to the version it started from. It shows under Branches in the search box.
- **Changelog lines** are plain strings. `[label](https://…)` makes a link; `[label](/nook)` links inside the site.
- **`years`** is the short date range the history shows under each version, e.g. `2020 – 2023`.
- **Changelog types:** `breaking`, `added`, `changed` and `known` each get a coloured tag in front of every line, listed in that order.
- **Look:** Geist and Geist Mono (self-hosted in `public/fonts`), one accent colour (terracotta). Green marks the latest release, amber the side branch and older releases. All are tokens at the top of `src/styles.css`.

## How it fits together

- `src/history.js` turns the data into history rows, routes and page titles.
- `src/router.js` is a small History API router. Every version pushes a history entry, so back and forward walk them.
- `scripts/prerender.js` writes `dist/<version>/index.html` for every page, plus `404.html`, `_redirects` (Netlify) and `sitemap.xml`.
- `public/og.png` shows 6.0. Regenerate it when 7.0 ships.
