# @zealakit/omniselect-vanilla

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

バニラ JavaScript と TypeScript 向けのヘッドレスな Select と Combobox。見た目のスタイリングはすべてあなた次第です。

独自の CSS と `data-*` 状態属性で各パーツをスタイリングしてください。Omniselect には CSS、アイコン、アニメーションは含まれていません。

> **Note**
> Omniselect は、Zealakit Overlay 上に構築された Select と Combobox 向けの焦点を絞ったヘッドレスプリミティブ集です。CSS を含まず、スタイル付きのマークアップもレンダリングしないため、見た目を完全にコントロールできます。仮想化、ユーザー作成可能なオプション、組み込みのタグコンポーネントは実装されていません。
>
> Omniselect は完全な UI ライブラリやデザインシステムの代替ではありません。大きなキットを導入せずにアクセシブルな選択プリミティブが必要な場合や、現在のライブラリの select が再スタイリングしにくい場合に使用してください。

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vanilla @zealakit/ui-engine
```

peer 依存関係: `@zealakit/omniselect` と `@zealakit/ui-engine`（該当する場合はフレームワークの peer 依存関係も）。ESM のみ。

## NativeSelect

関連付けられたラベル、オブジェクト値、ネイティブのフォーム動作を備えたセマンティックな `<select>` です。Overlay をバンドルに含めないようにするには、`/native` エントリからインポートしてください。

### Quick start

```html
<div id="fruit">
  <label>Fruit</label>
  <select name="fruit">
    <option value="apple" selected>Apple</option>
    <option value="banana">Banana</option>
  </select>
  <span data-part="indicator">▾</span>
</div>
```

```ts
import { createNativeSelect } from "@zealakit/omniselect-vanilla/native";

const handle = createNativeSelect(document.getElementById("fruit") as HTMLElement, {
  onValueChange: (value) => console.log(value),
});

handle.setValue("banana");
handle.destroy();
```

### Markup

| Marker | Element | Purpose |
| --- | --- | --- |
| ルート要素 | 任意 | `<select>` を含みます。`<select>` 自体でも構いません。 |
| `label` | `label` | `for` で select に関連付けられます。 |
| `[data-part="indicator"]` | 任意 | 装飾用スロット。`aria-hidden` が設定されます。 |

### Props

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `onValueChange` | `(value: string \| string[]) => void` | — | ユーザーの変更ごとおよびフォームリセット時に呼び出されます。 |

`createNativeSelect(root, options)` は handle を返します。

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| string[]` | 現在のキー、または `multiple` の場合はキーの配列。 |
| `setValue(value)` | `void` | キーで選択します。`onValueChange` は呼び出しません。 |
| `setInvalid(invalid)` | `void` | フィールドを無効としてマークします（`data-invalid`, `aria-invalid`）。 |
| `refresh()` | `void` | `disabled`、`required`、および選択状態を再読み込みします。 |
| `destroy()` | `void` | リスナーを削除します。 |

### Placeholder

空の `value` を持つプレースホルダーオプションに `selected`（および通常は `disabled`）を追加します。そうしないと、ブラウザーは最初の有効なオプションを選択します。選択されている間、コントロールには `data-placeholder` が付与されます。

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | 無効状態。 |
| `data-required` | Control, Label | フィールドが必須です。 |
| `data-invalid` | Control | ブラウザーの `invalid` イベント後に設定され、変更時にクリアされます。 |
| `data-placeholder` | Control | 単一の値が空です。 |

## Select

Overlay 上に構築されたフローティングポップオーバー付きのカスタム select です。WAI-ARIA の select-only combobox パターンを使用します。フォーカスは trigger に留まり、ハイライトされた項目は `aria-activedescendant` を通じて通知されます。`/select` エントリからインポートしてください。

### Quick start

```html
<div id="fruit">
  <span data-part="label">Fruit</span>
  <div data-part="control">
    <button data-part="trigger"><span data-part="value">Pick a fruit</span></button>
    <button data-part="clear">×</button>
  </div>
  <div data-part="popover">
    <div data-part="list">
      <div data-part="item" data-value="apple">Apple <span data-part="item-indicator">✓</span></div>
      <div data-part="item" data-value="banana">Banana</div>
    </div>
  </div>
</div>
```

```ts
import { createSelect } from "@zealakit/omniselect-vanilla/select";

const select = createSelect(document.getElementById("fruit") as HTMLElement, {
  defaultValue: "apple",
  onValueChange: (value) => console.log(value),
});

select.destroy();
```

### Props

| Marker | Element | Purpose |
| --- | --- | --- |
| `[data-part="trigger"]` | `button` | **必須。** フォーカス可能な trigger。 |
| `[data-part="popover"]` | 任意 | **必須。** フローティングサーフェス。 |
| `[data-part="list"]` | 任意 | **必須。** popover の内部。 |
| `[data-part="item"]` | 任意 | `data-value` がキー、`data-disabled` で無効化します。 |
| `label`, `control`, `value`, `clear`, `indicator`, `group`, `group-label`, `item-indicator`, `empty` | 任意 | `data-part` で検索されるオプションパーツ。 |

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string \| null` | `null` | 非制御時の初期値。 |
| `onValueChange` | `(value: string \| null) => void` | — | 値が変更されたときに呼び出されます。 |
| `defaultOpen` | `boolean` | `false` | 初期の開閉状態。 |
| `onOpenChange` | `(open, reason) => void` | — | 新しい状態と理由（`trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty`, または `imperative`）で呼び出されます。 |
| `disabled`, `required` | `boolean` | `false` | 開く操作と選択をブロックします。 |
| `closeOnSelect` | `boolean` | `true` | 選択後に閉じます。 |
| `allowsEmptyCollection` | `boolean` | `true` | `false` の場合、表示するものがないときは popover を開きません。 |
| `loop` | `boolean` | `false` | 両端でキーボードナビゲーションをループさせます。 |
| `placement`, `offset`, `matchWidth` | native | see below | popover の優先配置。 |
| `portal` | `Element \| null` | `document.body` | `true` は `document.body` にポータル、要素を指定するとそこにポータル、`false` はその場にレンダリングします。 |
| `clearLabel` | `string` | `"Clear selection"` | Clear ボタンのアクセシブル名。 |

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| null` | 選択されたキー。 |
| `setValue(value)` | `void` | キーで選択します。`onValueChange` は呼び出しません。 |
| `setInvalid(invalid)` | `void` | フィールドを無効としてマークします（`data-invalid`, `aria-invalid`）。 |
| `open()`, `close()` | `void` | 表示状態を変更します。 |
| `refresh()` | `void` | マークアップ変更後に項目を再読み込みします。 |
| `destroy()` | `void` | リスナーとオーバーレイを削除します。 |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | 選択中、最初、または最後の項目で開く | ハイライトを移動 |
| Home / End | 最初 / 最後の項目で開く | 最初 / 最後の項目へ移動 |
| PageDown / PageUp | — | 10 項目ずつ移動 |
| Enter / Space | 開く | ハイライトされた項目を選択 |
| Alt+ArrowUp | — | ハイライトされた項目を選択して閉じる |
| Tab | — | ハイライトされた項目を選択して閉じ、フォーカスを次へ移動 |
| Escape | — | 閉じて trigger にフォーカスを戻す |
| 印字可能文字 | 一致する項目を選択 | 一致する項目をハイライト |
| Backspace / Delete | `Clear` がマウントされている場合にクリア | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` または `closed`。 |
| `data-placeholder` | Trigger, Value | 何も選択されていません。 |
| `data-highlighted` | Item | キーボードまたはポインターによるハイライト。 |
| `data-selected`, `data-state` | Item | 選択済み（`checked`）かどうか。 |
| `data-disabled` | Root パーツ、Item、Group | 無効状態。 |
| `data-side`, `data-align` | Popover | 解決された配置。 |
| `--omniselect-anchor-width` | Popover | `matchWidth` 用の control の幅。 |
| `--omniselect-available-height` | Popover | popover 側に残っているスペース。 |

### Combobox

`Select.Input` を追加すると、Select が検索可能な combobox（WAI-ARIA のリストオートコンプリート付き編集可能 combobox）になります。入力欄は `role="combobox"` を持ちフォーカスを保持し、trigger は `triggerLabel` でラベル付けされた通常のボタンになります。ユーザーの入力に応じて項目がフィルタリングされます。

```html
<div data-part="control">
  <input data-part="input" type="text" placeholder="Search fruit" />
  <button data-part="trigger" type="button">▾</button>
</div>
```

### Combobox props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inputValue`, `defaultInputValue` | `string` | `""` | 検索テキスト。`inputValue` が定義されている場合は制御モード。 |
| `onInputChange` | `(text, reason) => void` | — | 理由: `input`, `select`, `clear`, `close`, または `reset`。 |
| `filter` | `FilterFn \| false` | contains | カスタム `(item, query) => boolean`、または外部フィルタリング（非同期検索）用の `false`。 |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | 入力欄がフォーカスを得たとき、または入力中に開く。 |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | 選択後にインプットが表示する内容。 |
| `restoreOnBlur` | `boolean` | `true` | 入力欄がフォーカスを失ったときに選択中のラベルを戻す。 |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | 入力中に最初の一致をハイライト、Tab でハイライト項目を選択。 |
| `triggerLabel` | `string` | `"Show options"` | combobox モードでの trigger のアクセシブル名。 |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| 文字入力 | テキストを編集してリストを開く | 項目をフィルタリング |
| ArrowDown / ArrowUp | 最初 / 最後の項目で開く | ハイライトを移動 |
| Alt+ArrowDown | ハイライトなしで開く | — |
| Enter | フォームに委ねる | ハイライトされた項目を選択 |
| Escape | テキストをクリア | 閉じて選択中のラベルを復元 |
| Tab | — | 閉じる。`autoSelectOnTab` の場合のみ選択 |
| Space | スペースを入力 | スペースを入力 |

フィルタリングはダイアクリティカルマークと大文字小文字を区別しません。除外された項目は登録されたまま何もレンダリングせず、一致のないグループは非表示になります。IME 変換中は、キー操作とフィルタリングは変換の完了を待ちます。サーバーは select-only のマークアップをレンダリングし、最初のクライアントエフェクトで combobox セマンティクスに切り替わります。

### Popover search

`Select.Popover` 内のリストの上に `Select.Input` を配置すると、ドロップダウン内に検索ボックスを埋め込めます。trigger は通常の select コントロール（プレースホルダー、値、またはチップ）のままです。popover を開くと入力欄にフォーカスが移り、入力中に矢印キーと Enter が機能し、ボックスは常に空から開始して閉じるたびにクリアされ、選択しても位置がずれません。入力欄が `role="combobox"` を持ち、trigger はラベルと値を保持し、ボックス内の Backspace でチップは削除されず、閉じると trigger にフォーカスが戻ります。インラインの combobox では、control の任意の場所（ボタンと入力欄以外）を押すと入力欄にフォーカスが移りリストが開きます。control を 1 つの角丸コンテナとしてスタイリングし、popover の幅には `--omniselect-anchor-width` を使い、検索ボックスを `position: sticky` にしてください。例でこれらすべてを示しています。

```html
<div data-part="control">
  <button data-part="trigger" type="button"><span data-part="value">Pick a fruit</span></button>
</div>
<div data-part="popover">
  <div class="search"><input data-part="input" type="text" placeholder="Search…" /></div>
  <div data-part="list">
    <div data-part="item" data-value="apple">Apple</div>
    <div data-part="empty">No results</div>
  </div>
</div>
```

### Multiple selection

値の配列を選択するには `multiple` を設定します。選択後もリストは開いたままになり、`Value` はラベルを結合し、チップをレンダリングできるよう選択された項目も公開します。パターンは APG の multiselectable listbox です。リストに `aria-multiselectable`、各項目に `aria-selected` が付きます。

```ts
const select = createSelect(root, {
  multiple: true,
  name: "fruits",
  defaultValue: ["apple"],
  onValueChange: (keys) => console.log(keys),
});

select.getValue(); // ["apple"]
```

### Multiple props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | 値の配列を選択します。`closeOnSelect` のデフォルトは `false` です。 |
| `maxSelected` | `number` | — | この数だけ選択されると残りの項目を無効化します。 |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | 追加と削除の丁寧なライブリージョンアナウンス。i18n 用にテキストを上書きできます。 |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | 開く | ハイライトされた項目を切り替え、リストを開いたままにする |
| Shift+ArrowDown / Shift+ArrowUp | — | 移動して項目を選択に追加 |
| Ctrl+A / Cmd+A | — | 表示中のすべての項目を選択（`maxSelected` がない場合） |
| Backspace | 入力が空のときに最後の値を削除（combobox） | 入力が空のときに最後の値を削除（combobox） |

### Forms

`name`（または `required`）を設定すると、Root 内に視覚的に隠されたネイティブ `<select>` が追加されるため、値は `NativeSelect` とまったく同じように `<form>` の送信、`FormData`、制約検証、フォームのリセットに参加します。複数の値は繰り返しのエントリとして送信されます。

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | フィールド名と所有する `<form>` の id。 |
| `required` | `boolean` | `false` | 何も選択されていない間はフォーム送信をブロックします。trigger には `data-invalid` とフォーカスが付与されます。 |
| `value` in FormData | keys | — | 各値は `itemToKey` 文字列として送信されます。 |

`Select.Input` を使うと、選択によって入力がクリアされ、デフォルトでリストが開いたままになります（`selectionBehavior="clear-input"`）。フォームリセットは `defaultValue` を復元します（制御モードではそれで `onValueChange` を呼び出します）。隠しフィールドを通じたオートフィルはキーを値にマッピングし、未知のキーは無視します。

### Async loading

`Select.LoadMore` はページネーションされたデータ用のセンチネルです。`Select.List` の最後に配置してください。リストが開いており、`hasMore` が `true` で、`isLoading` が `false` の状態で画面内にスクロールする（またはキーボードが最後の項目に到達する）と `onLoadMore` を呼び出します。ライブラリがフェッチを行うことはありません。リクエスト、ページ状態、デバウンスはすべてあなたが管理します。

```ts
const select = createSelect(root, {
  onLoadMore: () => {
    select.setLoadMore({ isLoading: true });
    fetchPage().then((rows) => {
      appendItems(rows);
      select.setLoadMore({ isLoading: false, hasMore: rows.length > 0 });
    });
  },
});

select.setLoadMore({ hasMore: true });
```

### LoadMore props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onLoadMore` | `() => void` | — | 次のページを取得します。リストの最後に `[data-part="load-more"]` センチネルが必要です。 |
| `setLoadMore({ isLoading, hasMore })` | `(state) => void` | — | ページ状態を報告します。読み込み中の重複リクエストをブロックします。 |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | ページを読み込み中です。 |
| `data-has-more` | LoadMore | さらにページがあります。 |
| `aria-busy` | List | ページを読み込み中です。 |

`isLoading` が `true` の間、重複リクエストはブロックされます。ページが完了してもセンチネルがまだ見えている（短いページの）場合、再スクロールなしで次のページが読み込まれます。項目はハイライト、スクロール位置、フォーカスを動かさずに追加されます。読み込み中リストには `aria-busy` が付き、`Empty` は読み込み終了まで待機し、ライブリージョンが進捗を通知します（`messages.loading` と `messages.loaded` で上書き可能）。非同期検索の場合は、`filter={false}` と `onInputChange` および `LoadMore` を組み合わせてください。選択された値は `itemToString` を通じてラベルを保持します。

### Notes

- 項目は popover がマウントされている間に登録されます。開くまで、選択された値にはラベルがありません。`itemToString` を渡すか、`Popover` に `forceMount` を設定して項目を登録したままにしてください（これにより閉じた状態でも先行入力が機能します）。
- `Popover` は CSS 終了アニメーションが完了するまで `data-state="closed"` でマウントされたままになるため、プレーンな CSS でアニメーションさせてください。
- Escape と外部クリックは Overlay の共有レイヤースタックを通過します。Overlay の `Dialog` 内の Select は Escape で先に閉じます。モーダル Dialog 内では、モーダルが他の body 子要素を inert にするため、`portal={false}` を設定する（またはダイアログコンテンツ内にポータルする）必要があります。
- `Clear` と `Indicator` は `Trigger` の中に配置してはならず、`Item`、`Group`、`Empty` は `List` の中に配置する必要があります。開発ビルドでは違反時に警告が出ます。
- 値は文字列です。項目はマークアップ内に存在し、`refresh()` で再読み込みされます。popover は閉じるとすぐに非表示になるため、終了アニメーションはありません。

## Status

`NativeSelect`、`Select`（単一、複数、フォーム）、combobox 検索、非同期読み込み（`Select.LoadMore`）が利用可能です。このパッケージは以下の Overlay 型もエクスポートします。

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vanilla` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — Vanilla 向けのインストールとインポートルール。

## License

MIT © Zealakit
