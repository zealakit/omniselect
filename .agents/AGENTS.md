# Agent instructions (Zealakit Omniselect)

Zealakit Omniselect is a **pnpm monorepo** of headless Select and Combobox primitives for
Vanilla TypeScript, React, Vue, and Svelte. There is one shared, framework-free logic package
(`@zealakit/omniselect`); adapters are thin and idiomatic to their framework. Floating
behavior comes from **`@zealakit/ui-engine`** layers and `/position` (X4), not from copied code.

This file is the root agent guidance. `.agents/` is the single source of truth for
repository-specific AI instructions: `AGENTS.md`, `CLAUDE.md`, and `.cursor/` are symlinks
into it — never duplicate instruction content outside `.agents/`.

## Always follow

- **Skill:** [.agents/skills/omniselect/SKILL.md](skills/omniselect/SKILL.md)
- **README skill:** [.agents/skills/readme-system/SKILL.md](skills/readme-system/SKILL.md)
  (load it before touching any README)
- **Rules:** [.agents/rules/](rules/)

Load the omniselect skill before code, test, docs, or release work. Keep hard rules here.

## Quick map

| Area | Path | Package |
| --- | --- | --- |
| Framework-agnostic logic (`.`, `./attach`) | `packages/core/` | `@zealakit/omniselect` (public, `private: false`) |
| Imperative DOM adapter | `packages/vanilla/` | `@zealakit/omniselect-vanilla` |
| React adapter | `packages/react/` | `@zealakit/omniselect-react` |
| Vue adapter | `packages/vue/` | `@zealakit/omniselect-vue` |
| Svelte adapter | `packages/svelte/` | `@zealakit/omniselect-svelte` |
| Integration examples | `examples/{vanilla,react,vue,svelte,nextjs}/` | private |
| Product documentation | root `README*.md` + `packages/*/README*.md` (EN, VI, CN) | — |
| User-facing integration skills | `skills/omniselect-*.md` | — |
| Dependency monitor | `monitor/` | local dashboard |
| Release packaging helper | `scripts/pack-packages.mjs` | — |
| README structure check | `scripts/check-readmes.mjs` | — |
| Agent skills | `.agents/skills/{omniselect,readme-system}/SKILL.md` | — |
| README cover image | `assets/images/omniselect-cover.svg` | — |

## Commands

```bash
pnpm install
pnpm build        # builds packages in topological order (core first)
pnpm typecheck    # requires a successful build (adapters resolve core from dist)
pnpm test         # core + vanilla + react + vue + svelte tests (Node test runner + happy-dom)
pnpm lint         # oxlint
pnpm lint:fix     # oxlint --fix
pnpm format       # oxfmt (write)
pnpm format:check # oxfmt --check (formatting gate)
pnpm check        # build + typecheck + test + lint + format check
pnpm clean        # remove package/example build output and local tarballs
pnpm pack:packages # pack all five package tarballs into artifacts/ (no publish)
pnpm release:check # full checks + package tarballs (no publish)
pnpm npm:publish:check # build + test all five, pack/inspect all five packages (no publish)
pnpm npm:publish:all   # same preflight, then publish all five packages
pnpm size         # gzip budgets per adapter entry (and `/native` must carry no floating code)
pnpm readme:check # README structure: EN/VI/CN parity, absolute links, H1 = package name

pnpm dev:vanilla
pnpm dev:react
pnpm dev:vue
pnpm dev:svelte
pnpm dev:nextjs

pnpm monitor      # dependency dashboard at http://127.0.0.1:4177
```

## Hard boundaries

- **Dependency direction:** adapters → `@zealakit/omniselect` and adapters → the engine
  (peer). Core never imports React, Vue, Svelte, the engine, or any adapter. No adapter imports
  another Omniselect adapter. No circular dependencies.
- **Core has zero runtime dependencies** and no DOM-framework or styling code.
- **Floating behavior comes only from `@zealakit/ui-engine`** — `createLayer` for dismissal,
  `computePosition`/`autoUpdate` from `/position` for placement. Never import another
  component package (X36), never import
  `@floating-ui/*`, never deep-import the engine's `dist`. The listbox keeps its own ARIA and
  owns its portal.
- **Engine dependency:** `@zealakit/ui-engine` is a **peer** (`^1.0.0-beta.2`); it is never a runtime
  dependency and is never bundled. `DismissReason` is a deprecated alias of omniselect's own
  `SelectDismissReason`.
- **Tests:** new behavior needs focused tests in the owning package (`packages/*/tests/`);
  run `pnpm test`. Do not add a second test framework or DOM library.
- **Lint and format:** use `oxlint` and `oxfmt` (Oxc), not another linter/formatter. Suppression
  comments must use `// oxlint-disable-next-line <rule> -- <reason>` and carry a concrete
  reason; keep them scoped to the smallest possible range and delete them when no longer needed.
- **SSR safety:** never touch `window`, `document`, `navigator`, or `matchMedia` during module
  initialization or during React/Vue/Svelte render. Guard DOM work behind lifecycle
  effects/actions.
- **TypeScript:** `type` aliases, not `interface` (except ambient declaration merging);
  `import type` for type-only imports; ESM with explicit `.js` relative specifiers.
- **Naming:** files and folders are `kebab-case`; exported React components are `PascalCase`.
- **Package surface:** do not export speculative or unimplemented APIs. No placeholder
  components, no fake implementations.
- **Public packaging:** `@zealakit/omniselect` and the four adapters are published to npm (`"private": false`). Adapters declare `@zealakit/omniselect` as a peer dependency rather than bundling it. Core keeps **no page-global state**: ids, live regions, layers and the gesture claim belong to the engine, which is shared across copies through its own versioned protocol (X11, spec §3). No adapter tarball depends on another component package.
- **Scope:** Select and Combobox (`Select` with an optional `Select.Input`) plus `NativeSelect`.
  No bundled CSS/themes, no schema validation, no JS animation engine. Virtualization,
  creatable options, and built-in tag components are out of scope unless explicitly requested.
  The public surface is frozen at 1.0.0 (`packages/*/tests/api.test.ts`).
- **Documentation:** There is intentionally no `docs/` folder and no separate docs app. Product
  documentation lives only in the root README and package READMEs, in EN, VI, and CN, following
  the [readme-system skill](skills/readme-system/SKILL.md).
  Keep runnable integration references in `examples/`.

## Definition of done

`pnpm build`, `pnpm typecheck`, `pnpm test`, `pnpm lint`, `pnpm format:check`, and
`pnpm readme:check` pass. Examples
still build (and SSR examples build) against the local workspace packages. Update this file and
the [skill](skills/omniselect/SKILL.md) when boundaries, commands, or workflows change.
