# @zealakit/omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

适用于 Zealakit Omniselect 的框架无关选择、集合、键盘导航与过滤逻辑。可直接用于 headless 集成，或搭配任意框架适配器（`@zealakit/omniselect-react`、`@zealakit/omniselect-vue`、`@zealakit/omniselect-svelte`、`@zealakit/omniselect-vanilla`）使用。

Core 不渲染任何内容，也不附带 CSS。它零运行时依赖，将 `@zealakit/ui-engine` 声明为 peer 依赖，且绝不导入任何框架。

> **Note**
> Omniselect 是专注于 Select 和 Combobox 的 headless 原语集合，构建于 `@zealakit/ui-engine` 之上。它不附带 CSS，也不渲染带样式的标记，因此视觉效果完全由你掌控。虚拟化、可创建选项和内置标签组件尚未实现。
>
> Omniselect 不是完整 UI 库或设计系统的替代品。当你需要无障碍的选择原语而不想引入大型组件库，或现有库的 select 难以重新设计样式时，请使用它。

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

零运行时依赖；`@zealakit/ui-engine` 为 peer 依赖，使页面上所有 Zealakit 包共享同一个 layer stack 和同一个 live region。

## Public API

| Export | Purpose |
| --- | --- |
| `getGlobalState(name, create)` | 所有已打包的 core 副本共享的页面级状态，存放在 `globalThis` 上带版本号的 `Symbol.for` 键下。 |

目前只导出共享状态辅助函数。选择、集合和导航模块将随组件版本一起提供。

## License

MIT © Zealakit
