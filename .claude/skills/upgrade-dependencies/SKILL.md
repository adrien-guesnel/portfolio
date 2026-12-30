---
name: upgrade-dependencies
description: Upgrade this portfolio's npm dependencies and fix package vulnerabilities. Use when asked to update/bump packages, refresh the lockfile, resolve `pnpm audit` findings, or handle Dependabot-style dependency issues.
---

# Upgrade dependencies

The npm packages only build and test the site: none of them reaches production. An audit finding is
therefore rarely urgent, and once or twice a year is enough. What faces the internet is Caddy, which
is updated by rebuilding the image.

## Rules

- pnpm only (>= 12). Never add a package to fix another one.
- `minimumReleaseAge` hides the packages published in the last 4 days: take the target versions from
  `pnpm outdated`, not from `pnpm view`.
- `package.json` uses caret ranges while `saveExact` is on: edit it by hand rather than with
  `pnpm add` or `pnpm update --latest`.

## Steps

1. `pnpm install`, `pnpm outdated`, `pnpm audit`: note the state before.
2. Edit the ranges in `package.json`, then `pnpm install`. Take an Astro major alone, after reading
   its upgrade guide on docs.astro.build.
3. If a finding remains in a transitive package, refresh it with `pnpm update <package> --depth 99`.
   Use an `overrides` entry in `pnpm-workspace.yaml` as a last resort, scoped to a major.
4. Verify:

```bash
pnpm lint
pnpm i18n-check
pnpm test:e2e                    # see CLAUDE.md for the preview server when run by an agent
pnpm install --frozen-lockfile
docker build -t portfolio .
```

5. Report the versions before and after, the audit count before and after, and the result of each
   check.
