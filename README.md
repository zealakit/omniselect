# Zealakit Omniselect

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless Select and Combobox primitives for building selection UIs in Vanilla TypeScript, React, Vue, and Svelte.

Status: **`1.0.0-beta.4` — beta release.**

> **Note**
> Omniselect is a focused, headless set of primitives for Select and Combobox, built on `@zealakit/ui-engine`. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Virtualization, creatable options, and built-in tag components are not implemented.
>
> Omniselect is not a replacement for a full UI library or design system. Use it when you need accessible selection primitives without adopting a large kit, or when your current library's select is hard to restyle.

## Installation

```bash
# With a framework adapter (3-piece install)
pnpm add @zealakit/omniselect @zealakit/omniselect-vanilla @zealakit/ui-engine
pnpm add @zealakit/omniselect @zealakit/omniselect-react @zealakit/ui-engine
pnpm add @zealakit/omniselect @zealakit/omniselect-vue @zealakit/ui-engine
pnpm add @zealakit/omniselect @zealakit/omniselect-svelte @zealakit/ui-engine

# Headless core only
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

## Documentation

- **Full Overview:**
  - [English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)
- **Core (`@zealakit/omniselect`):**
  - [English](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md)
- **Vanilla (`@zealakit/omniselect-vanilla`):**
  - [English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.de-DE.md)
- **React (`@zealakit/omniselect-react`):**
  - [English](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.de-DE.md)
- **Vue (`@zealakit/omniselect-vue`):**
  - [English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.de-DE.md)
- **Svelte (`@zealakit/omniselect-svelte`):**
  - [English](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.de-DE.md)
- **Specs & Migration:**
  - [Specs Index](https://github.com/zealakit/omniselect/blob/main/docs/specs/README.md)

## License

MIT © Zealakit
