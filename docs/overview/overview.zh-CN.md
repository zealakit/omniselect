# Zealakit Omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

用于在 Vanilla TypeScript、React、Vue 和 Svelte 中构建选择类界面的 headless Select 与 Combobox 原语。

- **Core** — `@zealakit/omniselect`，负责选择、集合、键盘导航和过滤的共享 headless 逻辑包。可直接单独使用，或搭配适配器使用。
- **Adapters** — React、Vue、Svelte 和 Vanilla 包。每个适配器都通过 `@zealakit/ui-engine`（layers 与 `/position`）浮动显示 listbox，处理定位与关闭。
- **SSR 安全** — 导入包时绝不会访问浏览器全局对象。

Omniselect 只处理选择状态、键盘导航、无障碍属性以及与 engine 上的 popover 连接，不附带样式、主题或图标。

> **Note**
> Omniselect 是专注于 Select 和 Combobox 的 headless 原语集合，构建于 `@zealakit/ui-engine` 之上。它不附带 CSS，也不渲染带样式的标记，因此视觉效果完全由你掌控。虚拟化、可创建选项和内置标签组件尚未实现。
>
> Omniselect 不是完整 UI 库或设计系统的替代品。当你需要无障碍的选择原语而不想引入大型组件库，或现有库的 select 难以重新设计样式时，请使用它。

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/omniselect` | Headless 核心（框架无关） | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md) |
| `@zealakit/omniselect-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.zh-CN.md) |
| `@zealakit/omniselect-react` | React 18 / 19 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.zh-CN.md) |
| `@zealakit/omniselect-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.zh-CN.md) |
| `@zealakit/omniselect-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.zh-CN.md) |

请安装 `@zealakit/omniselect`、你所用框架的适配器以及 `@zealakit/ui-engine`（core 与每个适配器都将其声明为 **peer**，使页面上所有 Zealakit 包共享同一个 layer stack 和同一个 live region）。也可仅安装 `@zealakit/omniselect` 与 `@zealakit/ui-engine` 以用于 headless 场景。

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

[`examples/`](https://github.com/zealakit/omniselect/blob/main/examples) 目录包含 Vanilla、React、Vue、Svelte 和 Next.js 的可运行集成项目。它们导入已编译的工作区包，因此请先构建。每个示例都展示了 `NativeSelect` 和 `Select`，以及一个带校验的表单（react-hook-form + zod、vee-validate + zod、TanStack Form + zod，或纯 `FormData` + zod）。

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Specs

- [迁移指南 (1.0.0)](https://github.com/zealakit/omniselect/blob/main/docs/specs/migration/migration.zh-CN.md) — 从 `@zealakit/overlay-*` 升级到 `@zealakit/ui-engine`。

## Agent Skills

将你所用框架的集成 skill 添加到 agent 的 skills 目录：

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — React 的安装与导入规则。
- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — Vue 的安装与导入规则。
- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — Svelte 的安装与导入规则。
- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — Vanilla 的安装与导入规则。

## License

MIT © Zealakit
