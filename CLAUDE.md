# CLAUDE.md — Portfolio Project

Static bilingual site (Astro), served by Caddy. The goal behind every choice: as few packages as
possible to maintain, and no npm code in production. Do not add a dependency when a few lines of
HTML, CSS or JavaScript do the job.

## Commands

Always use **pnpm** (>= 12). Settings live in `pnpm-workspace.yaml`.

```bash
pnpm dev          # dev server on port 3055
pnpm build        # static files in dist/
pnpm preview      # serves dist/ on port 3055
pnpm lint         # Biome (js, ts, css, json; not .astro)
pnpm lint:fix
pnpm i18n-check   # same keys in both message files
pnpm test:e2e     # builds, serves and tests the site
```

Astro detects AI agents and sends `astro dev` and `astro preview` to the background, which makes
Playwright fail with "Process from config.webServer exited early". An agent starts the server with
`pnpm preview` first, runs the tests with it already up, then stops it with
`pnpm astro preview stop`.

## Structure

```
messages/{fr,en}.json      every user-facing string
src/pages/[locale].astro   the page, built as /fr and /en
src/pages/404.astro
src/layouts/Base.astro     head, theme init, analytics
src/components/            one file per section, plus small shared pieces
src/scripts/home.ts        theme, menu, tabs, scroll effects, event tracking
src/styles/global.css      tokens, layout and motion
src/lib/                   locales, links, theme colors
src/assets/                images and font, hashed at build time
public/                    robots, sitemap, manifest, icons
Caddyfile                  redirects, headers, cache, /api/health
```

## Conventions

- `DESIGN.md` is the design and content reference. Read it before a visual or copy change, and
  update it in the same change.
- Colors only through the tokens of `global.css`. Each one has a light and a dark value through
  `light-dark()`; a new pair must reach WCAG AA in both themes.
- No hardcoded text in components (the 404 page is the only exception).
- The page must stay complete without JavaScript.
- Run the `accessibility-reviewer` agent after any visual or component change.
- Lines of 100 characters at most, 2 spaces.

## Addresses and deployment

- `/` redirects to `/fr`; `/fr` and `/en` are the only pages. Section ids (`#approach`,
  `#case-studies`…) are public links: do not rename them.
- The image exposes port 3000 and answers `/api/health`, both used by the cluster.
- `APP_VERSION`, `BUILD_DATE` and `GIT_SHA` are Docker build args shown in the footer. A semver
  `APP_VERSION` renders as `v1.4.0`, anything else as the channel, build date and commit.
- Push to `main` publishes the `staging` image, a `v*` tag publishes a release.
- Updating the web server means rebuilding the image: `caddy:2-alpine` follows the latest 2.x.

## Commits

One Conventional Commits subject line, without body or footer (checked by `.husky/commit-msg`).
