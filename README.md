# Zealakit Omniselect

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

[English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md) · [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md) · [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md) · [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md) · [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md) · [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md) · [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md) · [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md) · [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)

Headless Select and Combobox primitives for building selection UIs in Vanilla TypeScript, React, Vue, and Svelte.

Status: **`1.0.0-beta.4` — beta release.**

> **Note**
> Omniselect is a focused, headless set of primitives for Select and Combobox, built on `@zealakit/ui-engine`. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Virtualization, creatable options, and built-in tag components are not implemented.
>
> Omniselect is not a replacement for a full UI library or design system. Use it when you need accessible selection primitives without adopting a large kit, or when your current library's select is hard to restyle.

## Highlights

- **Core**: `@zealakit/omniselect` provides shared headless logic for selection, collections, keyboard navigation, and filtering.
- **Adapters**: React, Vue, Svelte, and Vanilla packages floating the listbox on `@zealakit/ui-engine` (layers and `/position`).
- **SSR-safe**: Importing any package never touches browser globals.

## Quick Install

```bash
# With a framework adapter (3-piece install)
pnpm add @zealakit/omniselect @zealakit/omniselect-vanilla @zealakit/ui-engine
pnpm add @zealakit/omniselect @zealakit/omniselect-react @zealakit/ui-engine
pnpm add @zealakit/omniselect @zealakit/omniselect-vue @zealakit/ui-engine
pnpm add @zealakit/omniselect @zealakit/omniselect-svelte @zealakit/ui-engine

# Headless core only
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

## Packages

- [`@zealakit/omniselect`](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md) — Headless core (framework-agnostic).
- [`@zealakit/omniselect-vanilla`](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.en-US.md) — Vanilla JS / TS adapter.
- [`@zealakit/omniselect-react`](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.en-US.md) — React 18 / 19 adapter.
- [`@zealakit/omniselect-vue`](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.en-US.md) — Vue 3.5+ adapter.
- [`@zealakit/omniselect-svelte`](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.en-US.md) — Svelte 5 adapter.

## Specs & Guides

- [Specs Index](https://github.com/zealakit/omniselect/blob/main/docs/specs/README.md) ([Migration Guide 1.0.0](https://github.com/zealakit/omniselect/blob/main/docs/specs/migration/migration.en-US.md))

---

### 👉 [Read full documentation](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md)

---

## License

MIT. See [LICENSE](https://github.com/zealakit/omniselect/blob/main/LICENSE).
