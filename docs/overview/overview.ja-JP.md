# Zealakit Omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Vanilla TypeScript、React、Vue、Svelte 向けの選択 UI を構築するための headless Select および Combobox プリミティブです。

- **Core** — `@zealakit/omniselect` は、選択、コレクション、キーボード操作、フィルタリングのための共通 headless ロジックパッケージです。単体またはアダプターと組み合わせて利用できます。
- **Adapters** — React、Vue、Svelte、Vanilla の各パッケージです。いずれも `@zealakit/ui-engine`（layers と `/position`）上でリストボックスをフローティング表示し、配置と閉じ制御を行います。
- **SSR セーフ** — パッケージをインポートしてもブラウザーのグローバル変数には一切触れません。

Omniselect は選択状態、キーボード操作、アクセシビリティ属性、および engine 上のポップオーバー連携のみを扱います。スタイル、テーマ、アイコンは同梱しません。

> **Note**
> Omniselect は `@zealakit/ui-engine` 上に構築された Select と Combobox 向けの headless プリミティブ集です。CSS やスタイル付きマークアップを含まないため、見た目は完全に自分で制御できます。仮想化、ユーザー作成可能なオプション、組み込みのタグコンポーネントは実装されていません。
>
> Omniselect は完全な UI ライブラリやデザインシステムの代替ではありません。大規模なキットを導入せずにアクセシブルな選択プリミティブが必要な場合や、現在のライブラリの select のスタイル変更が難しい場合に使用してください。

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/omniselect` | Headless コア（フレームワーク非依存） | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md) |
| `@zealakit/omniselect-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ja-JP.md) |
| `@zealakit/omniselect-react` | React 18 / 19 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ja-JP.md) |
| `@zealakit/omniselect-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ja-JP.md) |
| `@zealakit/omniselect-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ja-JP.md) |

`@zealakit/omniselect`、お使いのフレームワーク用アダプター、および `@zealakit/ui-engine`（core と各アダプターが **peer** として宣言しており、ページ上のすべての Zealakit パッケージが 1 つのレイヤースタックと 1 つのライブリージョンを共有します）をインストールしてください。headless 利用のみの場合は `@zealakit/omniselect` と `@zealakit/ui-engine` のみをインストールします。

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

[`examples/`](https://github.com/zealakit/omniselect/blob/main/examples) フォルダーには Vanilla、React、Vue、Svelte、Next.js 向けの実行可能な統合プロジェクトがあります。ビルド済みワークスペースパッケージをインポートするため、最初にビルドしてください。各例では `NativeSelect` と `Select`、さらにバリデーション付きフォーム（react-hook-form + zod、vee-validate + zod、TanStack Form + zod、または素の `FormData` + zod）を示しています。

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Specs

- [移行ガイド (1.0.0)](https://github.com/zealakit/omniselect/blob/main/docs/specs/migration/migration.ja-JP.md) — `@zealakit/overlay-*` から `@zealakit/ui-engine` へのアップグレード手順。

## Agent Skills

お使いのフレームワーク向け統合スキルをエージェントの skills ディレクトリに追加してください：

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — React 向けのインストールとインポート規則。
- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — Vue 向けのインストールとインポート規則。
- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — Svelte 向けのインストールとインポート規則。
- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — Vanilla 向けのインストールとインポート規則。

## License

MIT © Zealakit
