# Zealakit Omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless-примитивы Select и Combobox для создания интерфейсов выбора на Vanilla TypeScript, React, Vue и Svelte.

- **Core** — `@zealakit/omniselect`, общий headless-пакет логики для выбора, коллекций, клавиатурной навигации и фильтрации. Используйте напрямую или вместе с адаптером.
- **Adapters** — пакеты для React, Vue, Svelte и Vanilla. Каждый размещает выпадающий список поверх `@zealakit/ui-engine` (слои и `/position`) для позиционирования и закрытия.
- **Безопасность для SSR** — импорт пакета никогда не обращается к глобальным объектам браузера.

Omniselect управляет только состоянием выбора, клавиатурной навигацией, атрибутами доступности и привязкой popover к engine. Стили, темы и иконки не поставляются.

> **Note**
> Omniselect — это сфокусированный набор headless-примитивов для Select и Combobox на базе `@zealakit/ui-engine`. Он не включает CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. Виртуализация, создаваемые пользователем опции и встроенные компоненты тегов не реализованы.
>
> Omniselect не заменяет полноценную UI-библиотеку или дизайн-систему. Используйте его, когда нужны доступные примитивы выбора без подключения крупного набора компонентов или когда select в текущей библиотеке сложно перестилизовать.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/omniselect` | Headless-ядро (не зависит от фреймворка) | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md) |
| `@zealakit/omniselect-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ru-RU.md) |
| `@zealakit/omniselect-react` | React 18 / 19 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ru-RU.md) |
| `@zealakit/omniselect-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ru-RU.md) |
| `@zealakit/omniselect-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ru-RU.md) |

Установите `@zealakit/omniselect`, адаптер вашего фреймворка и `@zealakit/ui-engine` (который и core, и каждый адаптер объявляют как **peer**, чтобы все пакеты Zealakit на странице разделяли один стек слоёв и одну live region). Либо установите только `@zealakit/omniselect` и `@zealakit/ui-engine` для headless-использования.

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

Каталог [`examples/`](https://github.com/zealakit/omniselect/blob/main/examples) содержит готовые интеграционные проекты для Vanilla, React, Vue, Svelte и Next.js. Они импортируют собранные пакеты рабочего пространства, поэтому сначала выполните сборку. Каждый пример показывает `NativeSelect`, `Select` и форму с валидацией (react-hook-form + zod, vee-validate + zod, TanStack Form + zod или обычный `FormData` + zod).

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Specs

- [Руководство по миграции (1.0.0)](https://github.com/zealakit/omniselect/blob/main/docs/specs/migration/migration.ru-RU.md) — переход с `@zealakit/overlay-*` на `@zealakit/ui-engine`.

## Agent Skills

Добавьте навык интеграции для вашего фреймворка в каталог навыков агента:

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — правила установки и импорта для React.
- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — правила установки и импорта для Vue.
- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — правила установки и импорта для Svelte.
- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — правила установки и импорта для Vanilla.

## License

MIT © Zealakit
