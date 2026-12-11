# @zealakit/omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Logique de sélection, collection, navigation clavier et filtrage indépendante des frameworks pour Zealakit Omniselect. Utilisez-la directement pour des intégrations headless ou associez-la à l'un des adaptateurs de framework (`@zealakit/omniselect-react`, `@zealakit/omniselect-vue`, `@zealakit/omniselect-svelte`, `@zealakit/omniselect-vanilla`).

Core ne rend rien et ne fournit aucun CSS. Il n'a aucune dépendance d'exécution, déclare `@zealakit/ui-engine` en peer dependency et n'importe jamais de framework.

> **Note**
> Omniselect est un ensemble ciblé de primitives headless pour Select et Combobox, construit sur `@zealakit/ui-engine`. Il ne fournit aucun CSS et ne rend aucun balisage stylisé, vous gardez donc le contrôle total du rendu visuel. La virtualisation, les options créables et les composants de tags intégrés ne sont pas implémentés.
>
> Omniselect ne remplace pas une bibliothèque UI complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives de sélection accessibles sans adopter un gros kit, ou lorsque le select de votre bibliothèque actuelle est difficile à restyler.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

Zéro dépendance d'exécution ; `@zealakit/ui-engine` est une peer dependency afin que tous les paquets Zealakit de la page partagent une seule pile de couches et une seule région live.

## Public API

| Export | Purpose |
| --- | --- |
| `getGlobalState(name, create)` | État global à la page partagé par chaque copie bundlée de core, stocké sur `globalThis` sous une clé `Symbol.for` versionnée. |

Seul l'utilitaire d'état partagé est exporté aujourd'hui. Les modules de sélection, collection et navigation arriveront avec les versions des composants.

## License

MIT © Zealakit
