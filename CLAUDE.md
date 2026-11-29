# Repository instructions

- **Commit messages:** use `type: message` or `type(scope): message`. Scope is optional; include it only when useful and never use `repo` as a scope. Examples: `docs: clarify token naming` and `feat(primitives): add rating input`. Exception: release commits use `release <version>` (for example, `release 0.2.0`), never `chore(release): <version>`.
- **Branches and pull requests:** all work is based on `development` and merged into `development`. Every change, even a single commit, goes to a topic branch cut from `development` and lands through a pull request into `development` that is squash-merged (`gh pr create --base development`). `main` only takes the release pull request from `development`; merge it with a merge commit, not a squash, so `main` and `development` stay in sync. Never push straight to `development` or `main`.
- **Branch names:** `<type>/<short-task-description>` in lowercase kebab-case, such as `fix/select-focus-ring` or `feat/rating-input`. Never assistant names, random names or opaque IDs.
- **Library rules:** components hold no product, IPC or framework-specific code (no Electron, no Next.js imports). Every component `.tsx` starts with `'use client'`. Relative imports inside `src/` end in `.js` so the `tsc` output resolves everywhere. A part only one product needs stays in that product.
- **UI work:** a new component, variant, state or token is designed in `docs/DESIGN.md` first, then added to `src/` with its story in `kit/sections/<name>.stories.tsx` showing every state, in the same pull request. Check it in Storybook (`npm run storybook`) in both themes and both densities. Details: `docs/DESIGN.md`, "Working with the kit".
- **Versions:** semver, starting at 0.x: while 0.x a breaking change bumps the minor version. A release is a `release x.y.z` pull request into `main`, then a `vx.y.z` tag on main; the tag publishes to npm, so push one only when the user asks for that release.
- **GitHub Actions:** `.github/workflows/ci.yml` (lint, typecheck, unit and story tests, Storybook build, pack dry run on pull requests) and `.github/workflows/release.yml` (a `v*` tag on main: checks, `npm publish` through trusted publishing, a draft GitHub release) are the only pipelines. Do not add other workflows or triggers unless explicitly asked for that specific pipeline.

## Release descriptions

- Release descriptions contain only shipped changes that affect people using the package: new or changed components, tokens and styles, and breaking changes with how to migrate. Never include development history, testing results or CI details.
- Group changes into scope blocks, one `###` heading per area (for example Components, Tokens, Styles). Skip empty scopes.
