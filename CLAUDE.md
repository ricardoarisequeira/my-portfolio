# My portfolio

Ricardo's personal site and CV: a static React site built with Vite. Read `README.md` first.

## Where it runs

| Path | Runs on | Tools there |
|------|---------|-------------|
| `src/`, `public/`, `index.html` | Visitors' browsers (Safari and Chrome, laptops and phones) | Whatever the build outputs: static HTML, CSS and JS, no server |
| Build | Node 22 with `npm ci` | The scripts in `package.json` |

## Branches

Branch from `staging`; the PR goes against `staging`, never `main`. In Agent Office, the office pushes your
branch and opens the PR: don't push or run `gh pr create` yourself. Elsewhere, open it with
`gh pr create --base staging`. See "Hosting and releases" in `README.md`.

## Content

- Everything the site says comes from `src/content.json`. Change text there, not in the components.
- This is a CV: never invent jobs, dates, numbers, skills, results or links. When a fact is missing,
  leave it out and say so in the PR rather than guess.
- No phone numbers, addresses or other personal data beyond what is already on the site.

## Run it safely

Use a spare port, never the default one, and stop the server when you are done:

```sh
npm run dev -- --host 127.0.0.1 --port 5199 --strictPort &
# open http://127.0.0.1:5199 ; stop it with: kill $!
```

Pick another port if 5199 is taken. To check the production build instead: `npm run build`, then
`npm run preview -- --host 127.0.0.1 --port 5199 --strictPort`.

## How to check the UI

Any visible change: look at it at desktop and phone width before you finish. Nothing may overflow or be
cut off on a phone, text must be readable and links easy to tap.

```sh
office-shot "http://127.0.0.1:5199/" home-desktop
office-shot "http://127.0.0.1:5199/" home-phone --width 390
```

For anything you interact with (menus, search, links between pages), go through it in the browser and
check the console has no errors.

## Checks

- `npm run lint`
- `npm run build`
- CI runs both on every pull request.

## Rules

- Never deploy, and never push or merge: the maintainer reviews and deploys.
- Keep dependencies to what the site needs; say why in the PR when you add one.
