# @zealakit/omniselect-svelte

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Svelte 向けのヘッドレス Select および Combobox です。ビジュアルのスタイリングは利用者が自由に決められます。

各パーツは独自の CSS と `data-*` 状態属性でスタイリングします。Omniselect には CSS、アイコン、アニメーションは一切含まれていません。

> **Note**
> Omniselect は Zealakit Overlay 上に構築された、Select と Combobox に特化したヘッドレスプリミティブ集です。CSS を含まず、スタイル付きマークアップも描画しないため、見た目を完全にコントロールできます。仮想化、クリエイタブルな選択肢、組み込みのタグコンポーネントは実装されていません。
>
> Omniselect はフル機能の UI ライブラリやデザインシステムの代替ではありません。大規模なキットを導入せずにアクセシブルな選択プリミティブが必要な場合や、現在のライブラリの select が再スタイリングしにくい場合に使用してください。

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-svelte @zealakit/ui-engine
```

Peer dependencies: `@zealakit/omniselect` と `@zealakit/ui-engine`（該当する場合はフレームワークの peer も含む）。ESM 専用です。

## NativeSelect

関連付けられたラベル、オブジェクト値、ネイティブのフォーム動作を備えたセマンティックな `<select>` です。バンドルに Overlay を含めないようにするには `/native` エントリーからインポートしてください。

### Quick start

```svelte
<script lang="ts">
  import { NativeSelect } from "@zealakit/omniselect-svelte/native";

  let fruit = $state("apple");
</script>

<NativeSelect.Root bind:value={fruit} name="fruit">
  <NativeSelect.Label>Fruit</NativeSelect.Label>
  <NativeSelect.Control>
    <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
    <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
  </NativeSelect.Control>
  <NativeSelect.Indicator>▾</NativeSelect.Indicator>
</NativeSelect.Root>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (`bind:value`) | `T \| null` (`T[]` with `multiple`) | — | 制御された値。 |
| `defaultValue` | same | `null` (`[]`) | 非制御時の初期値。 |
| `onValueChange` | `(value) => void` | — | ユーザーによる変更時およびフォームのリセット時に呼ばれます。 |
| `multiple` | `boolean` | `false` | 単一の値ではなく配列を選択します。 |
| `itemToKey` | `(value: T) => string` | `String` | 値を `<option value>` および送信されるフォーム値にマップします。 |
| `name`, `form`, `required`, `disabled`, `autocomplete` | native | — | `<select>` にそのまま転送されます。 |
| `invalid` | `boolean` | `false` | フォームライブラリのエラーなど外部からフィールドを無効としてマークします：`data-invalid` と `aria-invalid` を設定します。値が変わってもクリアされません。 |
| `children` | `Snippet` | — | 各パーツ。Root は要素を描画しません。 |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | none | 値、フォーム props、オプションのコレクションを保持します。 |
| `Label` | `label` | control にリンクされます。 |
| `Control` | `select` | 唯一フォーカス可能な要素。その他の props は転送されます。 |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`、`disabled`；グループを無効にすると配下のオプションも無効になります。 |
| `Indicator` | `span` | 装飾用スロット、`aria-hidden`。 |

### Placeholder

空の状態には値が `null` のオプションを描画します。キーは `""` になり、選択されている間 control に `data-placeholder` が付与されます。

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | 無効状態。 |
| `data-required` | Control, Label | フィールドが必須です。 |
| `data-invalid` | Control | ブラウザの `invalid` イベント後に設定され、変更時にクリアされます。 |
| `data-placeholder` | Control | 単一の値が空です。 |

## Select

Overlay 上に構築されたフローティングポップオーバー付きのカスタム select です。WAI-ARIA の select-only combobox パターンに従い、フォーカスはトリガーに留まり、ハイライトされた項目は `aria-activedescendant` で通知されます。`/select` エントリーからインポートしてください。

### Quick start

```svelte
<script lang="ts">
  import { Select } from "@zealakit/omniselect-svelte/select";

  let fruit = $state<string | null>("apple");
</script>

<Select.Root bind:value={fruit}>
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
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (`bind:value`) | `T \| null` | — | 選択された値。定義されている場合は制御モードになります。 |
| `defaultValue` | `T \| null` | `null` | 非制御時の初期値。 |
| `onValueChange` | `(value: T \| null) => void` | — | 値が変更されたときに呼ばれます。 |
| `open` (`bind:open`) | `boolean` | — | 制御された開閉状態。 |
| `defaultOpen` | `boolean` | `false` | 初期の開閉状態。 |
| `onOpenChange` | `(open, reason) => void` | — | 新しい状態と理由（`trigger`、`keyboard`、`select`、`escape`、`tab`、`outside`、`toggle`、`empty`、または `imperative`）で呼ばれます。 |
| `itemToKey` | `(value: T) => string` | `String` | 値を安定した文字列キーにマップします。デフォルトは `String`。 |
| `itemToString` | `(value: T) => string` | `String` | 項目がまだマウントされていない選択値のラベル。 |
| `disabled`, `required` | `boolean` | `false` | 開く操作と選択をブロックします。 |
| `invalid` | `boolean` | `false` | フォームライブラリのエラーなど外部からフィールドを無効としてマークします：`data-invalid` と `aria-invalid` を設定します。値が変わってもクリアされません。 |
| `closeOnSelect` | `boolean` | `true` | 選択後に閉じます。 |
| `allowsEmptyCollection` | `boolean` | `true` | `false` の場合、表示するものがなければポップオーバーを開きません。 |
| `loop` | `boolean` | `false` | キーボードナビゲーションを両端でループさせます。 |
| `placement` | `Placement` | `"bottom-start"` | ポップオーバーの優先配置。 |
| `offset` | `number` | `4` | アンカーとポップオーバーの間隔（ピクセル）。 |
| `matchWidth` | `boolean` | `true` | ポップオーバーに `--omniselect-anchor-width` を設定します。 |
| `portal` | `boolean \| Element` | `true` | `true` は `document.body` にポータルし、要素を指定するとそこへポータル、`false` はその場に描画します。 |
| `children` | `Snippet` | — | 各パーツ。Root は要素を描画しません。 |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | none | 状態、ID、オプションのコレクション。 |
| `Label` | `span` | トリガーから参照されるアクセシブルな名前。 |
| `Control` | `div` | トリガーとクリアボタンをまとめます。ポップオーバーのアンカーになります。 |
| `Trigger` | `button` | `role="combobox"`；ポップオーバーを切り替え、キーボード操作を処理します。 |
| `Value` | `span` | 選択されたラベルまたはプレースホルダー。 |
| `Clear` | `button` | 選択をリセットします。トリガーの横に配置してください。 |
| `Indicator` | `span` | 装飾用アイコン、`aria-hidden`。 |
| `Popover` | `div` | flip と shift を備えたフローティングサーフェス。Escape と外側クリックで閉じます。 |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | ラベルで名付けられた `role="group"`；`disabled` は配下に伝播します。 |
| `Item` | `div` | `role="option"`；`value`、`disabled`、`textValue` を受け取ります。 |
| `ItemIndicator` | `span` | 自身の項目が選択されているときのみ描画されます。 |
| `Empty` | `div` | 表示するものがないときに描画されます。 |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | 閉じている間もポップオーバーを DOM 内に（非表示で）保持します。 |
| `Value` `placeholder` | `string` | — | 何も選択されていないときに表示されます。 |
| `Clear` `label` | `string` | `"Clear selection"` | Clear ボタンのアクセシブルな名前。 |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | オプションの値。トリガーはそのテキストを表示します。Value と先行入力検索に使われるテキスト。 |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | 選択中、先頭、または末尾の項目で開く | ハイライトを移動 |
| Home / End | 先頭 / 末尾の項目で開く | 先頭 / 末尾の項目へ移動 |
| PageDown / PageUp | — | 10 項目ずつ移動 |
| Enter / Space | 開く | ハイライト中の項目を選択 |
| Alt+ArrowUp | — | ハイライト中の項目を選択して閉じる |
| Tab | — | ハイライト中の項目を選択して閉じ、フォーカスを次へ移動 |
| Escape | — | 閉じてトリガーへフォーカスを戻す |
| 印字可能文字 | 一致する項目を選択 | 一致する項目をハイライト |
| Backspace / Delete | `Clear` がマウントされていればクリア | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` または `closed`。 |
| `data-placeholder` | Trigger, Value | 何も選択されていません。 |
| `data-highlighted` | Item | キーボードまたはポインターによるハイライト。 |
| `data-selected`, `data-state` | Item | 選択済み（`checked`）かどうか。 |
| `data-disabled` | Root の各パーツ、Item、Group | 無効状態。 |
| `data-side`, `data-align` | Popover | 解決された配置。 |
| `--omniselect-anchor-width` | Popover | `matchWidth` 用のコントロールの幅。 |
| `--omniselect-available-height` | Popover | ポップオーバー側の残りスペース。 |

### Combobox

`Select.Input` を追加すると、Select が検索可能なコンボボックス（WAI-ARIA のリストオートコンプリート付き編集可能コンボボックス）になります。入力欄が `role="combobox"` を持ちフォーカスを保持し、トリガーは `triggerLabel` でラベル付けされた通常のボタンになります。ユーザーの入力に応じて項目がフィルタリングされます。

```svelte
<Select.Root bind:value={fruit} bind:inputValue={query}>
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
| `filter` | `FilterFn \| false` | contains | カスタム `(item, query) => boolean`、または外部でフィルタリング（非同期検索）する場合は `false`。 |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | 入力欄がフォーカスを得たとき、または入力中に開きます。 |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | 選択後に入力欄へ何を表示するか。 |
| `restoreOnBlur` | `boolean` | `true` | 入力欄がフォーカスを失ったときに選択中のラベルを戻します。 |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | 入力中に最初の一致をハイライト；Tab キーでハイライト項目を選択。 |
| `triggerLabel` | `string` | `"Show options"` | combobox モードでのトリガーのアクセシブルな名前。 |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| 文字入力 | テキストを編集してリストを開く | 項目をフィルタリング |
| ArrowDown / ArrowUp | 先頭 / 末尾の項目で開く | ハイライトを移動 |
| Alt+ArrowDown | ハイライトなしで開く | — |
| Enter | フォームに委ねる | ハイライト中の項目を選択 |
| Escape | テキストをクリア | 閉じて選択中のラベルを復元 |
| Tab | — | 閉じる；`autoSelectOnTab` のときのみ選択 |
| Space | スペースを入力 | スペースを入力 |

フィルタリングは発音区別符号（アクセント記号）と大文字・小文字を区別しません。除外された項目も登録されたまま描画だけ行われず、一致のないグループは自動的に非表示になります。IME 変換中はキー処理とフィルタリングが変換確定まで待機します。サーバーは select-only マークアップを描画し、クライアントの最初の effect で combobox セマンティクスに切り替わります。

### Popover search

`Select.Input` を `Select.Popover` 内のリストの上に配置すると、ドロップダウンに埋め込まれた検索ボックスになります。トリガーは通常の select コントロール（プレースホルダー、値、またはチップ）のままです。ポップオーバーを開くと入力欄にフォーカスが移り、入力中も矢印キーと Enter が機能し、ボックスは常に空で始まり閉じるたびにクリアされ、選択しても位置がずれません。入力欄が `role="combobox"` を持ち、トリガーは自身のラベルと値を維持し、ボックス内の Backspace でチップが消えることはなく、閉じるとフォーカスがトリガーに戻ります。インラインコンボボックスでは、コントロール上の任意の場所（ボタンや入力欄以外）を押すと入力欄にフォーカスしてリストが開きます。コントロールを 1 つの角丸コンテナとしてスタイリングし、ポップオーバーの幅に `--omniselect-anchor-width` を使い、検索ボックスを `position: sticky` にします。例でこれらすべてを確認できます。

```svelte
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

`multiple` を設定すると値の配列を選択できます。選択後もリストは開いたままになり、`Value` はラベルを連結し、チップを描画できるよう選択済み項目も公開します。APG の multiselectable listbox パターンを採用しており、リストに `aria-multiselectable`、各項目に `aria-selected` が付きます。

```svelte
<Select.Root bind:value={fruits} multiple name="fruits">
  <Select.Control>
    <Select.Trigger>
      <Select.Value placeholder="Pick fruit">
        {#snippet children({ items, remove })}
          {#each items as item (item.key)}
            <span onclick={() => remove(item.value)}>{item.label} ×</span>
          {/each}
        {/snippet}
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
| `maxSelected` | `number` | — | この数だけ選択されたら残りの項目を無効化します。 |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | 追加と削除の丁寧なライブリージョン通知；i18n 用にテキストを上書きできます。 |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | 開く | ハイライト中の項目を切り替え、開いたままにする |
| Shift+ArrowDown / Shift+ArrowUp | — | 移動して項目を選択に追加 |
| Ctrl+A / Cmd+A | — | 表示中の全項目を選択（`maxSelected` がない場合） |
| Backspace | 入力欄が空のとき最後の値を削除（combobox） | 入力欄が空のとき最後の値を削除（combobox） |

### Forms

`name`（または `required`）を設定すると Root 内に視覚的に隠されたネイティブ `<select>` が追加されるため、`<form>` の送信、`FormData`、制約検証、フォームリセットに `NativeSelect` と全く同じように参加します。複数の値は繰り返しのエントリーとして送信されます。

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | フィールド名と所有する `<form>` の ID。 |
| `required` | `boolean` | `false` | 何も選択されていない場合にフォーム送信をブロック；トリガーに `data-invalid` とフォーカスが付きます。 |
| `value` in FormData | keys | — | 各値は `itemToKey` の文字列として送信されます。 |

`Select.Input` を使うと、選択時にデフォルトで入力欄がクリアされリストが開いたままになります（`selectionBehavior="clear-input"`）。フォームリセットは `defaultValue` を復元します（制御モードではその値で `onValueChange` を呼びます）。隠しフィールド経由のオートフィルはキーを値へマップし、未知のキーは無視します。

### Async loading

`Select.LoadMore` はページネーションデータ用のセンチネルです。`Select.List` の最後に配置してください。リストが開いていて `hasMore` が `true`、かつ `isLoading` が `false` の間にスクロールで画面内に入る（またはキーボードが最後の項目に到達する）と `onLoadMore` を呼びます。ライブラリ自体はフェッチを行いません：リクエスト、ページ状態、デバウンスはすべて利用者が管理します。

```svelte
<Select.List>
  {#each items as item (item.id)}
    <Select.Item value={item.id}>{item.name}</Select.Item>
  {/each}
  <Select.LoadMore isLoading={isFetching} hasMore={hasNextPage} onLoadMore={fetchNextPage}>
    Loading…
  </Select.LoadMore>
</Select.List>
```

### LoadMore props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isLoading` | `boolean` | **required** | ページを取得中です。 |
| `hasMore` | `boolean` | **required** | さらにページがあります。 |
| `onLoadMore` | `() => void` | **required** | 次のページを取得します。 |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | スクロールコンテナ周辺の先読み距離。 |
| `...div props` | — | — | センチネルに転送されます（`aria-hidden` が付与されます）。 |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | ページを読み込み中です。 |
| `data-has-more` | LoadMore | さらにページがあります。 |
| `aria-busy` | List | ページを読み込み中です。 |

`isLoading` が `true` の間は重複リクエストがブロックされます。ページの読み込みが終わってもセンチネルがまだ見えている場合（短いページ）、追加のスクロールなしで次のページが読み込まれます。項目はハイライト、スクロール位置、フォーカスを動かさずに追加されます。読み込み中はリストに `aria-busy` が付き、`Empty` は読み込み終了まで待機し、ライブリージョンが進捗を通知します（`messages.loading` と `messages.loaded` で上書き可能）。非同期検索には `filter={false}` と `onInputChange`、`LoadMore` を組み合わせてください；選択された値は `itemToString` によってラベルを保持します。

### Notes

- 項目はポップオーバーがマウントされている間に登録されます。開くまでは選択された値にラベルがありません：`itemToString` を渡すか、`Popover` に `forceMount` を設定して項目を登録状態に保ってください（これにより閉じた状態での先行入力検索も機能します）。
- `Popover` は CSS の終了アニメーションが終わるまで `data-state="closed"` でマウントされたままになるため、プレーンな CSS でアニメーションさせてください。
- Escape と外側クリックは Overlay の共有レイヤースタックを経由します。Overlay の `Dialog` 内にある Select は Escape で先に閉じます。モーダル Dialog 内では `portal={false}` を設定する（またはダイアログコンテンツ内にポータルする）必要があります。モーダルは他の body 子要素を inert にするためです。
- `Clear` と `Indicator` は `Trigger` の内側に配置してはならず、`Item`、`Group`、`Empty` は `List` の内側に配置する必要があります。開発ビルドではこれに反すると警告が出ます。

## Status

`NativeSelect`、`Select`（単一、複数、フォーム）、combobox 検索、非同期読み込み（`Select.LoadMore`）が利用可能です。このパッケージは下記の Overlay 型もエクスポートします。

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-svelte` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — Svelte 向けのインストールとインポートルール。

## License

MIT © Zealakit
