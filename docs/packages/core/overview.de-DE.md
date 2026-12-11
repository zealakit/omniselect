# @zealakit/omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Framework-unabhängige Logik für Auswahl, Collections, Tastaturnavigation und Filterung für Zealakit Omniselect. Direkt für Headless-Integrationen nutzbar oder kombiniert mit einem der Framework-Adapter (`@zealakit/omniselect-react`, `@zealakit/omniselect-vue`, `@zealakit/omniselect-svelte`, `@zealakit/omniselect-vanilla`).

Core rendert nichts und liefert kein CSS. Es hat null Laufzeitabhängigkeiten, deklariert `@zealakit/ui-engine` als Peer Dependency und importiert niemals ein Framework.

> **Note**
> Omniselect ist eine fokussierte, headless Sammlung von Primitiven für Select und Combobox auf Basis von `@zealakit/ui-engine`. Es enthält kein CSS und rendert kein gestyltes Markup, sodass Sie die volle Kontrolle über das Design behalten. Virtualisierung, erstellbare Optionen und integrierte Tag-Komponenten sind nicht implementiert.
>
> Omniselect ersetzt keine vollständige UI-Bibliothek oder ein Design-System. Nutzen Sie es, wenn Sie barrierefreie Auswahl-Primitive ohne ein großes Kit benötigen oder wenn sich das Select Ihrer aktuellen Bibliothek schwer umstylen lässt.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

Null Laufzeitabhängigkeiten; `@zealakit/ui-engine` ist eine Peer Dependency, damit alle Zealakit-Pakete auf der Seite einen Layer-Stack und eine Live-Region teilen.

## Public API

| Export | Purpose |
| --- | --- |
| `getGlobalState(name, create)` | Seitenweiter Zustand, der von jeder gebündelten Kopie von Core geteilt wird und unter einem versionierten `Symbol.for`-Schlüssel auf `globalThis` gespeichert ist. |

Derzeit wird nur der Helper für den geteilten Zustand exportiert. Module für Auswahl, Collections und Navigation folgen mit den Komponenten-Releases.

## License

MIT © Zealakit
