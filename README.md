# Constance Flow landing page

Static marketing site for **Constance Flow**, a local-first habit tracker for iOS and Android. The page previews all eight colour lamps in light and dark, explains the product, and links to store listings when they are available.

Design tokens live in `css/tokens.css` and `tokens.json`. Marketing copy in `index.html` must stay aligned with the approved handoff spec.

## Local preview

Serve the repo root under the GitHub Pages subpath so relative assets resolve the same way as production:

```bash
python3 -m http.server 8080 --directory .
```

Then open [http://localhost:8080/constance-flow-landing/](http://localhost:8080/constance-flow-landing/) — mount the folder at that path with a reverse proxy, or use:

```bash
mkdir -p /tmp/cf-site/constance-flow-landing && rsync -a ./ /tmp/cf-site/constance-flow-landing/ && python3 -m http.server 8080 --directory /tmp/cf-site
```

## Changing copy

All approved marketing copy lives in `index.html` (and `privacy.html` for the policy). Match wording to `HANDOFF.md` when editing.

## Themes

- **Tokens:** `css/tokens.css` and `tokens.json` (eight lamps, light/dark FlowColors).
- **Runtime:** `js/theme-init.js` (first paint) and `js/theme.js` persist lamp and appearance in `localStorage` (`constance-flow.landing.lamp`, `constance-flow.landing.appearance`).
- **Appearance:** follows `prefers-color-scheme` until the visitor chooses Light or Dark.

## Deploy

`.github/workflows/pages.yml` deploys the static files from `main` to GitHub Pages when Pages is enabled on the repository.

Public URL (canonical): `https://andrzj.github.io/constance-flow-landing/`