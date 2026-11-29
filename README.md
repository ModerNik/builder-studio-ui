# Builder Studio UI

The design system behind [Builder Studio](https://github.com/ModerNik/builder-studio): Tailwind CSS 4 design tokens (light and dark) and React 19 components built on Radix. The rules, tokens and component list are in [docs/DESIGN.md](docs/DESIGN.md).

## Install

```sh
npm i builder-studio-ui
```

Peer dependencies: `react` and `react-dom` 19, `tailwindcss` 4.

## Use

Import the styles once, after Tailwind, in your global stylesheet:

```css
@import 'tailwindcss';
@import 'builder-studio-ui/styles.css';
```

Import each component by its path:

```tsx
import { Button } from 'builder-studio-ui/primitives/button'
import { Dialog, DialogContent, DialogTrigger } from 'builder-studio-ui/primitives/dialog'
import { cn } from 'builder-studio-ui/lib/utils'
```

The theme is the `dark` class on `<html>`; without it the light theme applies. Components carry `'use client'`, so they work in Next.js App Router server components as client islands.

## Develop

```sh
npm ci
npm run typecheck
npm run lint
npm test           # unit tests, plus every story rendered in Chromium (npx playwright install chromium once)
npm run build      # dist/: one .js and .d.ts per source file
npm run storybook  # the catalogue at http://localhost:6006: every component in every state
```

The Storybook toolbar switches the theme (Dark, Light) and density (Compact, Touch). Stories live in `kit/sections/`, one file per component family.

```sh
npm run build-storybook   # static catalogue in storybook-static/
```

Pull requests into `development` and `main` run the same checks in CI (`.github/workflows/ci.yml`).

## Release

1. Merge a `release x.y.z` pull request from `development` into `main` (merge commit) that sets `version` in `package.json`.
2. Tag main and push the tag: `git tag vx.y.z origin/main && git push origin vx.y.z`.
3. `.github/workflows/release.yml` checks that the tag is on main and matches `package.json`, runs the checks, publishes to npm through trusted publishing with provenance, and drafts the GitHub release. Write the notes and publish the draft.

The first version is published by hand (`npm publish`), because npm only lets a package trust a workflow once it exists. Then add this repository and `release.yml` as the trusted publisher in the package settings on npmjs.com. The workflow skips publishing a version that is already on npm.

## Licence

AGPL-3.0-only with the additional terms in [legal/ADDITIONAL_TERMS.md](legal/ADDITIONAL_TERMS.md); see [NOTICE](NOTICE). The shadcn/ui-derived primitives keep their MIT notice in [legal/SHADCN-LICENSE.txt](legal/SHADCN-LICENSE.txt).
