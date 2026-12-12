# Zealakit Omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Primitives headless Select et Combobox pour créer des interfaces de sélection en Vanilla TypeScript, React, Vue et Svelte.

- **Core** — `@zealakit/omniselect`, le paquet de logique headless partagé pour la sélection, les collections, la navigation clavier et le filtrage. Utilisez-le directement ou avec un adaptateur.
- **Adapters** — paquets React, Vue, Svelte et Vanilla. Chacun fait flotter la liste sur `@zealakit/ui-engine` (couches et `/position`) pour le positionnement et la fermeture.
- **Compatible SSR** — importer un paquet n'accède jamais aux variables globales du navigateur.

Omniselect gère uniquement l'état de sélection, la navigation clavier, les attributs d'accessibilité et le câblage du popover sur l'engine. Il ne fournit ni styles, ni thèmes, ni icônes.

> **Note**
> Omniselect est un ensemble ciblé de primitives headless pour Select et Combobox, construit sur `@zealakit/ui-engine`. Il ne fournit aucun CSS et ne rend aucun balisage stylisé, vous gardez donc le contrôle total du rendu visuel. La virtualisation, les options créables et les composants de tags intégrés ne sont pas implémentés.
>
> Omniselect ne remplace pas une bibliothèque UI complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives de sélection accessibles sans adopter un gros kit, ou lorsque le select de votre bibliothèque actuelle est difficile à restyler.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/omniselect` | Cœur headless (indépendant du framework) | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md) |
| `@zealakit/omniselect-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.fr-FR.md) |
| `@zealakit/omniselect-react` | React 18 / 19 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.fr-FR.md) |
| `@zealakit/omniselect-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.fr-FR.md) |
| `@zealakit/omniselect-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.fr-FR.md) |

Installez `@zealakit/omniselect`, l'adaptateur de votre framework et `@zealakit/ui-engine` (que core et chaque adaptateur déclarent en **peer** afin que tous les paquets Zealakit de la page partagent une seule pile de couches et une seule région live). Ou installez directement `@zealakit/omniselect` et `@zealakit/ui-engine` pour un usage headless.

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

Le dossier [`examples/`](https://github.com/zealakit/omniselect/blob/main/examples) contient des projets d'intégration exécutables pour Vanilla, React, Vue, Svelte et Next.js. Ils importent les paquets compilés du workspace, donc compilez d'abord. Chaque exemple montre un `NativeSelect` et un `Select`, ainsi qu'un formulaire validé (react-hook-form + zod, vee-validate + zod, TanStack Form + zod ou `FormData` + zod simple).

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Specs

- [Guide de migration (1.0.0)](https://github.com/zealakit/omniselect/blob/main/docs/specs/migration/migration.fr-FR.md) — mise à niveau de `@zealakit/overlay-*` vers `@zealakit/ui-engine`.

## Agent Skills

Ajoutez le skill d'intégration de votre framework dans le dossier skills de votre agent :

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — règles d'installation et d'import pour React.
- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — règles d'installation et d'import pour Vue.
- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — règles d'installation et d'import pour Svelte.
- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — règles d'installation et d'import pour Vanilla.

## License

MIT © Zealakit
