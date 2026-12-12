# @zealakit/omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Независимая от фреймворка логика выбора, коллекций, клавиатурной навигации и фильтрации для Zealakit Omniselect. Используйте напрямую для headless-интеграций или вместе с одним из адаптеров фреймворков (`@zealakit/omniselect-react`, `@zealakit/omniselect-vue`, `@zealakit/omniselect-svelte`, `@zealakit/omniselect-vanilla`).

Core ничего не рендерит и не поставляет CSS. У него ноль runtime-зависимостей, `@zealakit/ui-engine` объявлен как peer dependency, и он никогда не импортирует фреймворк.

> **Note**
> Omniselect — это сфокусированный набор headless-примитивов для Select и Combobox на базе `@zealakit/ui-engine`. Он не включает CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. Виртуализация, создаваемые пользователем опции и встроенные компоненты тегов не реализованы.
>
> Omniselect не заменяет полноценную UI-библиотеку или дизайн-систему. Используйте его, когда нужны доступные примитивы выбора без подключения крупного набора компонентов или когда select в текущей библиотеке сложно перестилизовать.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

Ноль runtime-зависимостей; `@zealakit/ui-engine` является peer dependency, чтобы все пакеты Zealakit на странице разделяли один стек слоёв и одну live region.

## Public API

| Export | Purpose |
| --- | --- |
| `getGlobalState(name, create)` | Общее для страницы состояние, разделяемое каждой собранной копией core и хранящееся на `globalThis` под версионированным ключом `Symbol.for`. |

На данный момент экспортируется только помощник общего состояния. Модули выбора, коллекций и навигации появятся вместе с релизами компонентов.

## License

MIT © Zealakit
