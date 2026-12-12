# @zealakit/omniselect-vue

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Vue 向けの headless な Select と Combobox。見た目のスタイリングはすべてあなたが管理します。

独自の CSS と `data-*` 状態属性で各パーツをスタイリングしてください。Omniselect は CSS、アイコン、アニメーションを一切同梱しません。

> **Note**
> Omniselect は Zealakit Overlay 上に構築された、Select と Combobox 向けの集中した headless プリミティブ集です。CSS やスタイル付きマークアップを含まないため、見た目は完全に自分で制御できます。仮想化、ユーザー作成可能なオプション、組み込みのタグコンポーネントは実装されていません。
>
> Omniselect は完全な UI ライブラリやデザインシステムの代替ではありません。大規模なキットを導入せずにアクセシブルな選択プリミティブが必要な場合や、現在のライブラリの select のスタイル変更が難しい場合に使用してください。

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vue @zealakit/ui-engine
```

Peer dependencies: `@zealakit/omniselect` および `@zealakit/ui-engine`（該当する場合はフレームワークの peer も含む）。ESM 専用です。

## NativeSelect

関連付けられたラベル、オブジェクト値、ネイティブのフォーム動作を備えたセマンティックな `<select>` です。Overlay をバンドルに含めないよう `/native` エントリーからインポートしてください。

### Quick start

```vue
<script setup lang="ts">
import { ref } from "vue";
import { NativeSelect } from "@zealakit/omniselect-vue/native";

const fruit = ref("apple");
</script>

<template>
  <NativeSelect.Root v-model="fruit" name="fruit">
    <NativeSelect.Label>Fruit</NativeSelect.Label>
    <NativeSelect.Control>
      <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
      <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
    </NativeSelect.Control>
    <NativeSelect.Indicator>▾</NativeSelect.Indicator>
  </NativeSelect.Root>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` (`v-model`) | `T \| null` (`T[]` with `multiple`) | — | 制御された値。 |
| `defaultValue` | same | `null` (`[]`) | 非制御時の初期値。 |
| `@valueChange` | `(value) => void` | — | ユーザーによる変更ごと、およびフォームリセット時に呼ばれます。 |
| `multiple` | `boolean` | `false` | 単一値ではなく配列を選択します。 |
| `itemToKey` | `(value) => string` | `String` | 値を `<option value>` および送信されるフォーム値にマップします。 |
| `name`, `form`, `required`, `disabled`, `autocomplete` | native | — | `<select>` に転送されます。 |
| `invalid` | `boolean` | `false` | フォームライブラリのエラーなど外部からフィールドを無効としてマークします：`data-invalid` と `aria-invalid` を設定します。変更されてもクリアされません。 |
| default slot | `VNode[]` | — | パーツ群。Root は要素をレンダリングしません。 |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | なし | 値、フォーム props、オプションのコレクションを保持します。 |
| `Label` | `label` | コントロールに関連付けられます。 |
| `Control` | `select` | 唯一フォーカス可能な要素。その他の props は転送されます。 |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`、`disabled`；無効にすると配下のオプションも無効になります。 |
| `Indicator` | `span` | 装飾用スロット、`aria-hidden`。 |

### Placeholder

空の状態を表すために値が `null` のオプションをレンダリングします。キーは `""` になり、選択されている間コントロールに `data-placeholder` が付与されます。

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | 無効状態。 |
| `data-required` | Control, Label | フィールドが必須。 |
| `data-invalid` | Control | ブラウザの `invalid` イベント後に設定され、変更時にクリアされます。 |
| `data-placeholder` | Control | 単一値が空。 |

## Select

Overlay 上に構築されたフローティングポップオーバー付きのカスタム select です。WAI-ARIA の select-only combobox パターンを使用します：フォーカスはトリガーに留まり、ハイライトされた項目は `aria-activedescendant` を通じて通知されます。`/select` エントリーからインポートしてください。

### Quick start

```vue
<script setup lang="ts">
import { ref } from "vue";
import { Select } from "@zealakit/omniselect-vue/select";

const fruit = ref<string | null>("apple");
</script>

<template>
  <Select.Root v-model="fruit">
    <Select.Label>Fruit</Select.Label>
    <Select.Control>
      <Select.Trigger>
        <Select.Value placeholder="Pick a fruit" />
        <Select.Indicator>▾</Select.Indicator>
      </Select.Trigger>
      <Select.Clear>×</Select.Clear>
    </Select.Control>
    <Select.Popover>
      <Select.List>
        <Select.Item value="apple">Apple <Select.ItemIndicator>✓</Select.ItemIndicator></Select.Item>
        <Select.Item value="banana">Banana</Select.Item>
      </Select.List>
    </Select.Popover>
  </Select.Root>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` (`v-model`) | `T \| null` | — | 選択された値。定義されている場合は制御モードになります。 |
| `defaultValue` | `T \| null` | `null` | 非制御時の初期値。 |
| `@valueChange` | `(value) => void` | — | 値が変更されたときに呼ばれます。 |
| `open` (`v-model:open`) | `boolean` | — | 制御された開閉状態。 |
| `defaultOpen` | `boolean` | `false` | 初期の開閉状態。 |
| `@openChange` | `(open, reason) => void` | — | 新しい状態と理由（`trigger`、`keyboard`、`select`、`escape`、`tab`、`outside`、`toggle`、`empty`、または `imperative`）で呼ばれます。 |
| `itemToKey` | `(value: T) => string` | `String` | 値を安定した文字列キーにマップします。デフォルトは `String`。 |
| `itemToString` | `(value: T) => string` | `String` | 項目がマウントされていない選択値のラベル。 |
| `disabled`, `required` | `boolean` | `false` | 開く操作と選択をブロックします。 |
| `invalid` | `boolean` | `false` | フォームライブラリのエラーなど外部からフィールドを無効としてマークします：`data-invalid` と `aria-invalid` を設定します。変更されてもクリアされません。 |
| `closeOnSelect` | `boolean` | `true` | 選択後に閉じます。 |
| `allowsEmptyCollection` | `boolean` | `true` | `false` のとき、表示するものがなければポップオーバーを開きません。 |
| `loop` | `boolean` | `false` | キーボードナビゲーションを両端でループさせます。 |
| `placement` | `Placement` | `"bottom-start"` | ポップオーバーの優先配置。 |
| `offset` | `number` | `4` | アンカーとポップオーバー間の隙間（ピクセル）。 |
| `matchWidth` | `boolean` | `true` | ポップオーバーに `--omniselect-anchor-width` を設定します。 |
| `portal` | `boolean \| Element` | `true` | `true` は `document.body` にポータル、要素を指定するとその要素にポータル、`false` はその場にレンダリングします。 |
| `children` | `VNode[]` | — | パーツ群。Root は要素をレンダリングしません。 |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | なし | 状態、id、オプションのコレクション。 |
| `Label` | `span` | トリガーから参照されるアクセシブルな名前。 |
| `Control` | `div` | トリガーとクリアをグループ化します。ポップオーバーのアンカーになります。 |
| `Trigger` | `button` | `role="combobox"`；ポップオーバーを切り替え、キーボードを処理します。 |
| `Value` | `span` | 選択されたラベルまたはプレースホルダー。 |
| `Clear` | `button` | 選択をリセットします。トリガーの隣に配置してください。 |
| `Indicator` | `span` | 装飾用アイコン、`aria-hidden`。 |
| `Popover` | `div` | flip と shift を備えたフローティングサーフェス。Escape と外側クリックで閉じます。 |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | ラベルで名付けられた `role="group"`；`disabled` は配下にカスケードします。 |
| `Item` | `div` | `role="option"`；`value`、`disabled`、`textValue` を受け取ります。 |
| `ItemIndicator` | `span` | 項目が選択されている間だけレンダリングされます。 |
| `Empty` | `div` | 表示するものがないときにレンダリングされます。 |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | 閉じている間もポップオーバーを DOM 内に（非表示で）保持します。 |
| `Value` `placeholder` | `string` | — | 何も選択されていないときに表示されます。 |
| `Clear` `label` | `string` | `"Clear selection"` | Clear ボタンのアクセシブルな名前。 |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | オプションの値；トリガーはそのテキストを表示します。Value とタイプアヘッドに使用されるテキスト。 |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | 選択中、最初、または最後の項目で開く | ハイライトを移動 |
| Home / End | 最初 / 最後の項目で開く | 最初 / 最後の項目へ移動 |
| PageDown / PageUp | — | 10 項目ずつ移動 |
| Enter / Space | 開く | ハイライトされた項目を選択 |
| Alt+ArrowUp | — | ハイライトされた項目を選択して閉じる |
| Tab | — | ハイライトされた項目を選択し、閉じてフォーカスを次へ移動 |
| Escape | — | 閉じてトリガーにフォーカスを戻す |
| 印字可能文字 | 一致する項目を選択 | 一致する項目をハイライト |
| Backspace / Delete | `Clear` がマウントされている場合にクリア | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` または `closed`。 |
| `data-placeholder` | Trigger, Value | 何も選択されていません。 |
| `data-highlighted` | Item | キーボードまたはポインターによるハイライト。 |
| `data-selected`, `data-state` | Item | 選択済み（`checked`）かどうか。 |
| `data-disabled` | Root parts, Item, Group | 無効状態。 |
| `data-side`, `data-align` | Popover | 解決された配置。 |
| `--omniselect-anchor-width` | Popover | `matchWidth` 用のコントロールの幅。 |
| `--omniselect-available-height` | Popover | ポップオーバー側の残りスペース。 |

### Combobox

`Select.Input` を追加すると、Select が検索可能なコンボボックス（リストオートコンプリート付き WAI-ARIA editable combobox パターン）になります。入力欄が `role="combobox"` を持ちフォーカスを保持し、トリガーは `triggerLabel` でラベル付けされた通常のボタンになります。入力に応じて項目がフィルタリングされます。

```vue
<Select.Root v-model="fruit">
  <Select.Control>
    <Select.Input placeholder="Search fruit" />
    <Select.Trigger><Select.Indicator>▾</Select.Indicator></Select.Trigger>
    <Select.Clear>×</Select.Clear>
  </Select.Control>
  <Select.Popover>
    <Select.List>
      <Select.Item value="apple">Apple</Select.Item>
      <Select.Empty>No results</Select.Empty>
    </Select.List>
  </Select.Popover>
</Select.Root>
```

### Combobox props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inputValue`, `defaultInputValue` | `string` | `""` | 検索テキスト。`inputValue` が定義されている場合は制御モード。 |
| `onInputChange` | `(text, reason) => void` | — | 理由：`input`、`select`、`clear`、`close`、または `reset`。 |
| `filter` | `FilterFn \| false` | contains | カスタム `(item, query) => boolean`、または外部フィルタリング（非同期検索）用の `false`。 |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | 入力欄にフォーカスしたとき、または入力中に開きます。 |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | 選択後に入力欄へ何を表示するか。 |
| `restoreOnBlur` | `boolean` | `true` | 入力欄がフォーカスを失ったときに選択中のラベルを戻します。 |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | 入力中に最初の一致をハイライト；Tab でハイライトを選択。 |
| `triggerLabel` | `string` | `"Show options"` | コンボボックスモード時のトリガーのアクセシブルな名前。 |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| 入力 | テキストを編集してリストを開く | 項目をフィルタリング |
| ArrowDown / ArrowUp | 最初 / 最後の項目で開く | ハイライトを移動 |
| Alt+ArrowDown | ハイライトなしで開く | — |
| Enter | フォームに委ねる | ハイライトされた項目を選択 |
| Escape | テキストをクリア | 閉じて選択中のラベルを復元 |
| Tab | — | 閉じる；`autoSelectOnTab` 時のみ選択 |
| Space | スペースを入力 | スペースを入力 |

フィルタリングはダイアクリティカルマークと大文字・小文字を区別しません。除外された項目は登録されたまま何もレンダリングせず、一致のないグループは自身を非表示にします。IME 変換中は、キー操作とフィルタリングは変換確定まで待機します。サーバーは select-only のマークアップをレンダリングし、最初のクライアントエフェクトでコンボボックスのセマンティクスに切り替わります。

### Popover search

`Select.Input` を `Select.Popover` 内のリストの上に配置すると、ドロップダウン内に検索ボックスを埋め込めます。トリガーは通常の select コントロール（プレースホルダー、値、またはチップ）のままです。ポップオーバーを開くと入力欄にフォーカスが当たり、入力中も矢印キーと Enter が機能し、ボックスは空で開始して閉じるたびにクリアされ、選択しても位置がずれません。入力欄が `role="combobox"` を持ち、トリガーはラベルと値を維持し、ボックス内の Backspace でチップは削除されず、閉じるとフォーカスはトリガーに戻ります。インラインのコンボボックスでは、コントロール上のどこか（ボタンや入力欄以外）を押すと入力欄にフォーカスしてリストを開きます。コントロールを 1 つの角丸コンテナとしてスタイリングし、ポップオーバー幅に `--omniselect-anchor-width` を使い、検索ボックスを `position: sticky` にしてください。例ですべて確認できます。

```vue
<Select.Root>
  <Select.Control>
    <Select.Trigger>
      <Select.Value placeholder="Pick a fruit" />
      <Select.Indicator>▾</Select.Indicator>
    </Select.Trigger>
  </Select.Control>
  <Select.Popover>
    <div class="search"><Select.Input placeholder="Search…" /></div>
    <Select.List>
      <Select.Item value="apple">Apple</Select.Item>
      <Select.Empty>No results</Select.Empty>
    </Select.List>
  </Select.Popover>
</Select.Root>
```

### Multiple selection

`multiple` を設定すると値の配列を選択できます。選択後もリストは開いたままになり、`Value` がラベルを連結し、チップをレンダリングできるよう選択済み項目も公開します。パターンは APG の multiselectable listbox です：リストに `aria-multiselectable`、各項目に `aria-selected` が付きます。

```vue
<Select.Root v-model="fruits" multiple name="fruits">
  <Select.Control>
    <Select.Trigger>
      <Select.Value placeholder="Pick fruit" v-slot="{ items, remove }">
        <span v-for="item in items" :key="item.key" @click="remove(item.value)">{{ item.label }} ×</span>
      </Select.Value>
    </Select.Trigger>
  </Select.Control>
  <Select.Popover>
    <Select.List>
      <Select.Item value="apple">Apple</Select.Item>
      <Select.Item value="banana">Banana</Select.Item>
    </Select.List>
  </Select.Popover>
</Select.Root>
```

### Multiple props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | 値の配列を選択；`closeOnSelect` のデフォルトは `false` になります。 |
| `maxSelected` | `number` | — | この数だけ選択されたら残りの項目を無効にします。 |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | 追加と削除の丁寧なライブリージョン通知；i18n 用にテキストを上書きできます。 |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | 開く | ハイライトされた項目を切り替え、開いたままにする |
| Shift+ArrowDown / Shift+ArrowUp | — | 移動して項目を選択に追加 |
| Ctrl+A / Cmd+A | — | 表示中のすべての項目を選択（`maxSelected` がない場合） |
| Backspace | 入力が空のとき最後の値を削除（combobox） | 入力が空のとき最後の値を削除（combobox） |

### Forms

`name`（または `required`）を設定すると Root 内に視覚的に隠されたネイティブ `<select>` が追加され、`NativeSelect` とまったく同じように `<form>` 送信、`FormData`、制約検証、フォームリセットに参加します。複数値は重複エントリとして送信されます。

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | フィールド名と所有する `<form>` の id。 |
| `required` | `boolean` | `false` | 何も選択されていない間フォーム送信をブロックします；トリガーは `data-invalid` とフォーカスを受け取ります。 |
| `value` in FormData | keys | — | 各値はその `itemToKey` 文字列として送信されます。 |

`Select.Input` を使うと、選択によって入力がクリアされ、デフォルトでリストが開いたままになります（`selectionBehavior="clear-input"`）。フォームリセットは `defaultValue` を復元します（制御モードではそれで `onValueChange` を呼び出します）。隠しフィールドを通じたオートフィルはキーを値にマップし直し、未知のキーは無視します。

### Async loading

`Select.LoadMore` はページネーションデータ用のセンチネルです。`Select.List` の最後に配置してください。リストが開いており、`hasMore` が `true` で `isLoading` が `false` の間に表示領域へスクロールされる（またはキーボードが最後の項目に達する）と `onLoadMore` を呼び出します。ライブラリがフェッチを行うことはありません：リクエスト、ページ状態、デバウンスはあなたが管理します。

```vue
<Select.List>
  <Select.Item v-for="item in items" :key="item.id" :value="item.id">{{ item.name }}</Select.Item>
  <Select.LoadMore :is-loading="isFetching" :has-more="hasNextPage" @load-more="fetchNextPage">
    Loading…
  </Select.LoadMore>
</Select.List>
```

### LoadMore props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isLoading` | `boolean` | **required** | ページを取得中です。 |
| `hasMore` | `boolean` | **required** | さらにページが存在します。 |
| `onLoadMore` | `() => void` | **required** | 次のページを取得します。 |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | スクロールコンテナ周囲のプリフェッチ距離。 |
| `...div props` | — | — | `aria-hidden` を持つセンチネルに転送されます。 |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | ページを読み込み中です。 |
| `data-has-more` | LoadMore | さらにページが存在します。 |
| `aria-busy` | List | ページを読み込み中です。 |

`isLoading` が `true` の間は重複リクエストがブロックされます。ページ読み込み完了後もセンチネルがまだ見えている場合（短いページ）、再度スクロールせずに次のページが読み込まれます。項目はハイライト、スクロール位置、フォーカスを動かさずに追加されます。読み込み中、リストには `aria-busy` が付き、`Empty` は読み込み終了まで待機し、ライブリージョンが進捗を通知します（`messages.loading` と `messages.loaded` で上書き可能）。非同期検索では `filter={false}` と `onInputChange` および `LoadMore` を組み合わせてください；選択済みの値は `itemToString` を通じてラベルを保持します。

### Notes

- 項目はポップオーバーがマウントされている間に登録されます。開くまでは選択された値にラベルがありません：`itemToString` を渡すか、`Popover` に `forceMount` を設定して項目を登録したままにしてください（これにより閉じている間のタイプアヘッドも機能します）。
- `Popover` は CSS の終了アニメーションが終わるまで `data-state="closed"` のままマウントされ続けるため、通常の CSS でアニメーションしてください。
- Escape と外側のクリックは Overlay の共有レイヤースタックを通ります。Overlay `Dialog` 内の Select は Escape で先に閉じます。モーダル Dialog 内では、モーダルが他の body 子要素を inert にするため `portal={false}` を設定してください（またはダイアログコンテンツ内にポータルしてください）。
- `Clear` と `Indicator` は `Trigger` の内側に配置してはならず、`Item`、`Group`、`Empty` は `List` の内側に配置する必要があります；開発ビルドでは違反時に警告が出ます。

## Status

`NativeSelect`、`Select`（単一、複数、フォーム）、コンボボックス検索、非同期読み込み（`Select.LoadMore`）が利用可能です。パッケージは以下の Overlay 型もエクスポートしています。

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vue` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — Vue 向けのインストールとインポートルール。

## License

MIT © Zealakit
