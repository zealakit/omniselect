# @zealakit/omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Zealakit Omniselect 向けのフレームワーク非依存な選択、コレクション、キーボードナビゲーション、フィルタリングロジックです。headless 統合として直接利用するか、各フレームワークアダプター（`@zealakit/omniselect-react`、`@zealakit/omniselect-vue`、`@zealakit/omniselect-svelte`、`@zealakit/omniselect-vanilla`）と組み合わせて使用します。

Core は何もレンダリングせず、CSS も同梱しません。ランタイム依存関係はゼロで、`@zealakit/ui-engine` を peer dependency として宣言し、フレームワークをインポートすることは一切ありません。

> **Note**
> Omniselect は `@zealakit/ui-engine` 上に構築された Select と Combobox 向けの headless プリミティブ集です。CSS やスタイル付きマークアップを含まないため、見た目は完全に自分で制御できます。仮想化、ユーザー作成可能なオプション、組み込みのタグコンポーネントは実装されていません。
>
> Omniselect は完全な UI ライブラリやデザインシステムの代替ではありません。大規模なキットを導入せずにアクセシブルな選択プリミティブが必要な場合や、現在のライブラリの select のスタイル変更が難しい場合に使用してください。

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

ランタイム依存関係ゼロ；`@zealakit/ui-engine` は peer dependency であり、ページ上のすべての Zealakit パッケージが 1 つのレイヤースタックと 1 つのライブリージョンを共有します。

## Public API

| Export | Purpose |
| --- | --- |
| `getGlobalState(name, create)` | バンドルされたすべての core のコピー間で共有されるページグローバル状態。バージョン付き `Symbol.for` キーで `globalThis` に保存されます。 |

現在エクスポートされているのは共有状態ヘルパーのみです。選択、コレクション、ナビゲーションモジュールはコンポーネントリリースに合わせて提供されます。

## License

MIT © Zealakit
