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

## Licence

AGPL-3.0-only with the additional terms in [legal/ADDITIONAL_TERMS.md](legal/ADDITIONAL_TERMS.md); see [NOTICE](NOTICE). The shadcn/ui-derived primitives keep their MIT notice in [legal/SHADCN-LICENSE.txt](legal/SHADCN-LICENSE.txt).
