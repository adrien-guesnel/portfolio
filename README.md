# Portfolio

Source of [aguesnel.fr](https://aguesnel.fr), a static bilingual site (French and English) built
with Astro and served by Caddy.

Nothing from npm runs in production: the image contains HTML, CSS, a small script and the Caddy
binary. The npm packages are only used to build and test.

## Getting started

Requires the Node version of `.nvmrc` and pnpm 12 or later.

```bash
pnpm install
pnpm dev          # http://localhost:3055
pnpm build        # static files in dist/
pnpm preview      # serves dist/ on port 3055
```

## Editing the content

| What | Where |
|---|---|
| Every text | `messages/fr.json` and `messages/en.json` |
| Links (Cal.com, LinkedIn, Malt, articles) | `src/lib/constants.ts` |
| Colors, sizes, layout | `src/styles/global.css` |
| Images | `src/assets/img/` |

Both message files must keep the same structure: `pnpm i18n-check` reports the differences.

## Checks

```bash
pnpm lint         # Biome
pnpm i18n-check   # same keys in French and English
pnpm test:e2e     # Playwright, on the built site
```

CI runs them on every pull request.

## Container

```bash
docker build -t portfolio .
docker run --rm -p 3000:3000 portfolio
```

The container listens on port 3000 as user 1001, runs with a read-only file system and without any
capability, and answers `/api/health` for the Kubernetes probes. The addresses and headers are in
`Caddyfile`.

## License

MIT © Adrien Guesnel
