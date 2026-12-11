# Zealakit Omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless Select- und Combobox-Primitive für Auswahl-UIs in Vanilla TypeScript, React, Vue und Svelte.

- **Core** — `@zealakit/omniselect`, das gemeinsame Headless-Logikpaket für Auswahl, Collections, Tastaturnavigation und Filterung. Direkt oder mit einem Adapter nutzbar.
- **Adapters** — Pakete für React, Vue, Svelte und Vanilla. Jeder Adapter positioniert die Listbox über `@zealakit/ui-engine` (Layers und `/position`) und übernimmt das Schließen.
- **SSR-sicher** — der Import eines Pakets greift niemals auf Browser-Globals zu.

Omniselect verwaltet nur Auswahlzustand, Tastaturnavigation, Barrierefreiheitsattribute und die Popover-Anbindung an die Engine. Es liefert keine Styles, Themes oder Icons mit.

> **Note**
> Omniselect ist eine fokussierte, headless Sammlung von Primitiven für Select und Combobox auf Basis von `@zealakit/ui-engine`. Es enthält kein CSS und rendert kein gestyltes Markup, sodass Sie die volle Kontrolle über das Design behalten. Virtualisierung, erstellbare Optionen und integrierte Tag-Komponenten sind nicht implementiert.
>
> Omniselect ersetzt keine vollständige UI-Bibliothek oder ein Design-System. Nutzen Sie es, wenn Sie barrierefreie Auswahl-Primitive ohne ein großes Kit benötigen oder wenn sich das Select Ihrer aktuellen Bibliothek schwer umstylen lässt.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/omniselect` | Headless-Core (framework-unabhängig) | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md) |
| `@zealakit/omniselect-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.de-DE.md) |
| `@zealakit/omniselect-react` | React 18 / 19 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.de-DE.md) |
| `@zealakit/omniselect-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.de-DE.md) |
| `@zealakit/omniselect-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.de-DE.md) |

Installieren Sie `@zealakit/omniselect`, Ihren Framework-Adapter und `@zealakit/ui-engine` (das sowohl Core als auch jeder Adapter als **peer** deklariert, damit alle Zealakit-Pakete auf der Seite einen Layer-Stack und eine Live-Region teilen). Oder installieren Sie `@zealakit/omniselect` und `@zealakit/ui-engine` direkt für Headless-Nutzung.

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

## Examples

Der Ordner [`examples/`](https://github.com/zealakit/omniselect/blob/main/examples) enthält lauffähige Integrationsprojekte für Vanilla, React, Vue, Svelte und Next.js. Sie importieren die gebauten Workspace-Pakete, also zuerst bauen. Jedes Beispiel zeigt ein `NativeSelect` und ein `Select` sowie ein validiertes Formular (react-hook-form + zod, vee-validate + zod, TanStack Form + zod oder reines `FormData` + zod).

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Specs

- [Migrationsleitfaden (1.0.0)](https://github.com/zealakit/omniselect/blob/main/docs/specs/migration/migration.de-DE.md) — Upgrade von `@zealakit/overlay-*` auf `@zealakit/ui-engine`.

## Agent Skills

Fügen Sie den Integrations-Skill für Ihr Framework zum Skills-Verzeichnis Ihres Agents hinzu:

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — Installations- und Importregeln für React.
- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — Installations- und Importregeln für Vue.
- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — Installations- und Importregeln für Svelte.
- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — Installations- und Importregeln für Vanilla.

## License

MIT © Zealakit
