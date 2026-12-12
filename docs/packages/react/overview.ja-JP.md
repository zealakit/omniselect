# @zealakit/omniselect-react

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

React 向けの headless Select および Combobox。見た目のスタイリングはすべて自分で制御できます。

各パーツを独自の CSS と `data-*` 状態属性でスタイリングします。Omniselect には CSS、アイコン、アニメーションは一切含まれません。

> **Note**
> Omniselect は Zealakit Overlay 上に構築された Select と Combobox 向けの headless プリミティブ集です。CSS やスタイル付きマークアップを含まないため、見た目は完全に自分で制御できます。仮想化、ユーザー作成可能なオプション、組み込みのタグコンポーネントは実装されていません。
>
> Omniselect は完全な UI ライブラリやデザインシステムの代替ではありません。大規模なキットを導入せずにアクセシブルな選択プリミティブが必要な場合や、現在のライブラリの select のスタイル変更が難しい場合に使用してください。

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-react @zealakit/ui-engine
```

Peer 依存関係: `@zealakit/omniselect` および `@zealakit/ui-engine`（該当する場合はフレームワークの peer も含む）。ESM のみ。

## NativeSelect

関連付けられたラベル、オブジェクト値、ネイティブのフォーム動作を備えたセマンティックな `<select>` です。Overlay をバンドルに含めないように `/native` エントリーからインポートしてください。

### Quick start

```tsx
import { NativeSelect } from "@zealakit/omniselect-react/native";

export function FruitSelect() {
  return (
    <NativeSelect.Root defaultValue="apple" name="fruit" onValueChange={(value) => console.log(value)}>
      <NativeSelect.Label>Fruit</NativeSelect.Label>
      <NativeSelect.Control>
        <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
        <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
      </NativeSelect.Control>
      <NativeSelect.Indicator>▾</NativeSelect.Indicator>
    </NativeSelect.Root>
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T \| null` (`T[]` with `multiple`) | — | 制御された値。 |
| `defaultValue` | same | `null` (`[]`) | 非制御時の初期値。 |
| `onValueChange` | `(value) => void` | — | ユーザーによる変更時およびフォームリセット時に呼ばれます。 |
| `multiple` | `boolean` | `false` | 単一値ではなく配列を選択します。 |
| `itemToKey` | `(value: T) => string` | `String` | 値を `<option value>` および送信されるフォーム値にマップします。 |
| `name`, `form`, `required`, `disabled`, `autoComplete` | native | — | `<select>` に転送されます。 |
| `invalid` | `boolean` | `false` | フォームライブラリのエラーなど外部からフィールドを無効としてマークします。`data-invalid` と `aria-invalid` を設定します。値変更ではクリアされません。 |
| `children` | `ReactNode` | — | パーツ群。Root は要素をレンダリングしません。 |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | なし | 値、フォーム props、オプションのコレクションを保持します。 |
| `Label` | `label` | control に関連付けられます。 |
| `Control` | `select` | 唯一のフォーカス可能要素。その他の props は転送されます。 |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`。無効化すると配下のオプションも無効になります。 |
| `Indicator` | `span` | 装飾用スロット、`aria-hidden`。 |

### Placeholder

空の状態を表すには `value` が `null` のオプションをレンダリングします。キーは `""` になり、選択中は control に `data-placeholder` が付与されます。

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | 無効状態。 |
| `data-required` | Control, Label | 必須フィールド。 |
| `data-invalid` | Control | ブラウザの `invalid` イベント後に設定され、変更時にクリアされます。 |
| `data-placeholder` | Control | 単一値が空の状態。 |

## Select

Overlay 上に構築されたフローティング popover 付きカスタム select です。WAI-ARIA の select-only combobox パターンを使用し、フォーカスはトリガーに留まり、ハイライトされた項目は `aria-activedescendant` で通知されます。`/select` エントリーからインポートしてください。

### Quick start

```tsx
import { Select } from "@zealakit/omniselect-react/select";

export function FruitSelect() {
  return (
    <Select.Root defaultValue="apple" onValueChange={(value) => console.log(value)}>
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
          <Select.Item value="apple">
            Apple <Select.ItemIndicator>✓</Select.ItemIndicator>
          </Select.Item>
          <Select.Item value="banana">Banana</Select.Item>
        </Select.List>
      </Select.Popover>
    </Select.Root>
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T \| null` | — | 選択された値。定義されている場合は制御されます。 |
| `defaultValue` | `T \| null` | `null` | 非制御時の初期値。 |
| `onValueChange` | `(value: T \| null) => void` | — | 値が変更されたときに呼ばれます。 |
| `open` | `boolean` | — | 制御された開閉状態。 |
| `defaultOpen` | `boolean` | `false` | 初期の開閉状態。 |
| `onOpenChange` | `(open, reason) => void` | — | 新しい状態と理由（`trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty`, `imperative`）で呼ばれます。 |
| `itemToKey` | `(value: T) => string` | `String` | 値を安定した文字列キーにマップします。デフォルトは `String`。 |
| `itemToString` | `(value: T) => string` | `String` | 項目がマウントされていない選択値のラベル。 |
| `disabled`, `required` | `boolean` | `false` | 開閉と選択をブロックします。 |
| `invalid` | `boolean` | `false` | フォームライブラリのエラーなど外部からフィールドを無効としてマークします。`data-invalid` と `aria-invalid` を設定します。値変更ではクリアされません。 |
| `closeOnSelect` | `boolean` | `true` | 選択後に閉じます。 |
| `allowsEmptyCollection` | `boolean` | `true` | `false` の場合、表示するものがなければ popover は開きません。 |
| `loop` | `boolean` | `false` | リストの端でキーボードナビゲーションをループします。 |
| `placement` | `Placement` | `"bottom-start"` | 優先する popover の配置。 |
| `offset` | `number` | `4` | アンカーと popover の間の隙間（ピクセル）。 |
| `matchWidth` | `boolean` | `true` | popover に `--omniselect-anchor-width` を設定します。 |
| `portal` | `boolean \| Element` | `true` | `true` は `document.body` にポータル、要素指定はその要素にポータル、`false` はその場でレンダリング。 |
| `children` | `ReactNode` | — | パーツ群。Root は要素をレンダリングしません。 |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | なし | 状態、id、オプションのコレクション。 |
| `Label` | `span` | アクセシブルな名前。トリガーから参照されます。 |
| `Control` | `div` | トリガーとクリアをグループ化。popover はこれにアンカーされます。 |
| `Trigger` | `button` | `role="combobox"`。popover の開閉とキーボード操作を処理します。 |
| `Value` | `span` | 選択されたラベルまたはプレースホルダー。 |
| `Clear` | `button` | 選択をリセットします。トリガーの横に配置します。 |
| `Indicator` | `span` | 装飾用アイコン、`aria-hidden`。 |
| `Popover` | `div` | flip と shift を備えたフローティングサーフェス。Escape と外部クリックで閉じます。 |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | ラベルで名前付けられた `role="group"`。`disabled` が配下に伝播します。 |
| `Item` | `div` | `role="option"`。`value`, `disabled`, `textValue` を受け取ります。 |
| `ItemIndicator` | `span` | 項目が選択されている間のみレンダリングされます。 |
| `Empty` | `div` | 表示する項目がないときにレンダリングされます。 |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | 閉じている間も popover を DOM に（非表示で）保持します。 |
| `Value` `placeholder` | `string` | — | 何も選択されていないときに表示されます。 |
| `Clear` `label` | `string` | `"Clear selection"` | Clear ボタンのアクセシブルな名前。 |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | オプションの値。トリガーはそのテキストを表示します。Value とタイプアヘッド用のテキスト。 |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | 選択済み、先頭、または末尾の項目で開く | ハイライトを移動 |
| Home / End | 先頭 / 末尾の項目で開く | 先頭 / 末尾の項目へ移動 |
| PageDown / PageUp | — | 10 項目ずつ移動 |
| Enter / Space | 開く | ハイライト中の項目を選択 |
| Alt+ArrowUp | — | ハイライト中の項目を選択して閉じる |
| Tab | — | ハイライト中の項目を選択し、閉じてフォーカスを移動 |
| Escape | — | 閉じてトリガーにフォーカスを戻す |
| 印字可能文字 | 一致する項目を選択 | 一致する項目をハイライト |
| Backspace / Delete | `Clear` がマウントされている場合にクリア | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` または `closed`。 |
| `data-placeholder` | Trigger, Value | 何も選択されていない状態。 |
| `data-highlighted` | Item | キーボードまたはポインターによるハイライト。 |
| `data-selected`, `data-state` | Item | 選択済み（`checked`）かどうか。 |
| `data-disabled` | Root parts, Item, Group | 無効状態。 |
| `data-side`, `data-align` | Popover | 解決された配置。 |
| `--omniselect-anchor-width` | Popover | control の幅（`matchWidth` 用）。 |
| `--omniselect-available-height` | Popover | popover 側の利用可能な高さ。 |

### Combobox

`Select.Input` を追加すると、Select を検索可能な combobox（リストオートコンプリート付き WAI-ARIA editable combobox）に変えられます。入力欄が `role="combobox"` を持ちフォーカスを保持し、トリガーは `triggerLabel` でラベル付けされた通常のボタンになります。入力に応じて項目がフィルタリングされます。

```tsx
<Select.Root>
  <Select.Control>
    <Select.Input placeholder="Search fruit" />
    <Select.Trigger>
      <Select.Indicator>▾</Select.Indicator>
    </Select.Trigger>
    <Select.Clear>×</Select.Clear>
  </Select.Control>
  <Select.Popover>
    <Select.List>
      <Select.Item value="apple">Apple</Select.Item>
      <Select.Item value="banana">Banana</Select.Item>
      <Select.Empty>No results</Select.Empty>
    </Select.List>
  </Select.Popover>
</Select.Root>
```

### Combobox props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inputValue`, `defaultInputValue` | `string` | `""` | 検索テキスト。`inputValue` が定義されている場合は制御されます。 |
| `onInputChange` | `(text, reason) => void` | — | 理由: `input`, `select`, `clear`, `close`, または `reset`。 |
| `filter` | `FilterFn \| false` | contains | カスタムの `(item, query) => boolean`、または外部フィルタリング（非同期検索）用の `false`。 |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | 入力欄がフォーカスを得たとき、または入力中に開きます。 |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | 選択後に入力欄に表示する内容。 |
| `restoreOnBlur` | `boolean` | `true` | 入力欄がフォーカスを失ったときに選択中のラベルを復元します。 |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | 入力中に最初の一致をハイライト；Tab でハイライトを選択。 |
| `triggerLabel` | `string` | `"Show options"` | combobox モードでのトリガーのアクセシブルな名前。 |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| 文字入力 | テキストを編集してリストを開く | 項目をフィルタリング |
| ArrowDown / ArrowUp | 先頭 / 末尾の項目で開く | ハイライトを移動 |
| Alt+ArrowDown | ハイライトなしで開く | — |
| Enter | フォームに委ねる | ハイライト中の項目を選択 |
| Escape | テキストをクリア | 閉じて選択中のラベルを復元 |
| Tab | — | 閉じる；`autoSelectOnTab` 時のみ選択 |
| Space | スペースを入力 | スペースを入力 |

フィルタリングはダイアクリティカルマークと大文字・小文字を区別しません。除外された項目も登録されたままですが何もレンダリングせず、一致のないグループは自身を非表示にします。IME 変換中はキー処理とフィルタリングは変換確定まで待機します。サーバーは select-only のマークアップをレンダリングし、クライアントの最初のエフェクトで combobox セマンティクスに切り替わります。

### Popover search

ドロップダウン内に埋め込まれた検索ボックスを作るには、`Select.Popover` 内のリストの上に `Select.Input` を配置します。トリガーは通常の select コントロール（プレースホルダー、値、またはチップ）のままです。popover を開くと入力欄にフォーカスが移り、入力中も矢印キーと Enter が機能し、検索ボックスは常に空で始まり閉じるたびにクリアされ、選択しても位置がずれません。入力欄が `role="combobox"` を持ち、トリガーはラベルと値を保持し、ボックス内での Backspace はチップを削除せず、閉じるとトリガーにフォーカスが戻ります。インライン combobox では、コントロール上の任意の場所（ボタンや入力欄以外）を押すと入力欄にフォーカスしてリストが開きます。コントロールを 1 つの角丸コンテナとしてスタイリングし、popover の幅には `--omniselect-anchor-width` を使い、検索ボックスを `position: sticky` にしてください。例でこれらすべてを確認できます。

```tsx
<Select.Root>
  <Select.Control>
    <Select.Trigger>
      <Select.Value placeholder="Pick a fruit" />
      <Select.Indicator>▾</Select.Indicator>
    </Select.Trigger>
  </Select.Control>
  <Select.Popover>
    <div className="search">
      <Select.Input placeholder="Search…" />
    </div>
    <Select.List>
      <Select.Item value="apple">Apple</Select.Item>
      <Select.Empty>No results</Select.Empty>
    </Select.List>
  </Select.Popover>
</Select.Root>
```

### Multiple selection

複数の値の配列を選択するには `multiple` を設定します。選択後もリストは開いたままになり、`Value` はラベルを連結し、チップをレンダリングできるよう選択済み項目も公開します。パターンは APG の multiselectable listbox で、リストに `aria-multiselectable`、各項目に `aria-selected` が付きます。

```tsx
<Select.Root multiple name="fruits" defaultValue={["apple"]}>
  <Select.Control>
    <Select.Trigger>
      <Select.Value placeholder="Pick fruit">
        {({ items, remove }) =>
          items.map((item) => (
            <span key={item.key} onClick={() => remove(item.value)}>
              {item.label} ×
            </span>
          ))
        }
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
| `multiple` | `boolean` | `false` | 値の配列を選択します。`closeOnSelect` のデフォルトは `false`。 |
| `maxSelected` | `number` | — | この数に達すると残りの項目を無効化します。 |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | 追加と削除の丁寧なライブリージョン通知。i18n 用にテキストを上書き可能。 |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | 開く | ハイライト中の項目をトグルし、開いたままにする |
| Shift+ArrowDown / Shift+ArrowUp | — | 移動して項目を選択に追加 |
| Ctrl+A / Cmd+A | — | 表示中の全項目を選択（`maxSelected` なしの場合） |
| Backspace | 入力欄が空のとき最後の値を削除（combobox） | 入力欄が空のとき最後の値を削除（combobox） |

### Forms

`name`（または `required`）を設定すると Root 内に視覚的に非表示のネイティブ `<select>` が追加され、`<form>` 送信、`FormData`、制約検証、フォームリセットに `NativeSelect` と全く同じように参加します。複数の値は繰り返しエントリとして送信されます。

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | フィールド名と所有する `<form>` の id。 |
| `required` | `boolean` | `false` | 何も選択されていない場合にフォーム送信をブロックします。トリガーに `data-invalid` とフォーカスが付与されます。 |
| `value` in FormData | keys | — | 各値は `itemToKey` の文字列として送信されます。 |

`Select.Input` を使う場合、選択するとデフォルトで入力欄をクリアしてリストを開いたままにします（`selectionBehavior="clear-input"`）。フォームリセットは `defaultValue` を復元します（制御モードではそれで `onValueChange` を呼び出します）。隠しフィールドを通じた自動入力はキーを値にマップし、未知のキーは無視します。

### Async loading

`Select.LoadMore` はページネーションデータ用のセンチネルです。`Select.List` の最後に配置すると、リストが開いていて `hasMore` が `true` かつ `isLoading` が `false` の状態でスクロールして表示されたとき（またはキーボードが最後の項目に到達したとき）に `onLoadMore` を呼び出します。ライブラリが直接フェッチすることはなく、リクエスト、ページ状態、デバウンスはすべて開発者が管理します。

```tsx
<Select.List>
  {items.map((item) => (
    <Select.Item key={item.id} value={item.id}>{item.name}</Select.Item>
  ))}
  <Select.LoadMore isLoading={isFetching} hasMore={hasNextPage} onLoadMore={fetchNextPage}>
    Loading…
  </Select.LoadMore>
</Select.List>
```

### LoadMore props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isLoading` | `boolean` | **required** | ページを取得中。 |
| `hasMore` | `boolean` | **required** | さらにページが存在する。 |
| `onLoadMore` | `() => void` | **required** | 次のページを取得。 |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | スクロールコンテナ周囲のプリフェッチ距離。 |
| `...div props` | — | — | `aria-hidden` が付いたセンチネルに転送されます。 |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | ページを読み込み中。 |
| `data-has-more` | LoadMore | さらにページが存在する。 |
| `aria-busy` | List | ページを読み込み中。 |

`isLoading` が `true` の間は重複リクエストがブロックされます。ページの読み込みが完了してもセンチネルがまだ見えている場合（短いページ）、再スクロールなしで次のページが読み込まれます。項目はハイライト、スクロール位置、フォーカスを動かさずに追加されます。読み込み中、リストには `aria-busy` が付き、`Empty` は読み込み終了まで待機し、ライブリージョンが進捗を通知します（`messages.loading` と `messages.loaded` で上書き可能）。非同期検索では `filter={false}` と `onInputChange`、`LoadMore` を組み合わせてください。選択された値は `itemToString` を通じてラベルを保持します。

### Notes

- 項目は popover がマウントされている間に登録されます。開く前は選択された値にラベルがないため、`itemToString` を渡すか、`Popover` に `forceMount` を設定して項目を登録状態に保ってください（これにより閉じた状態でのタイプアヘッドも機能します）。
- `Popover` は CSS の終了アニメーションが完了するまで `data-state="closed"` のままマウントされ続けるため、通常の CSS でアニメーションしてください。
- Escape と外部クリックは Overlay の共有レイヤースタックを通ります。Overlay の `Dialog` 内にある Select は Escape で先に閉じます。モーダル Dialog 内では、モーダルが他の body 子要素を inert にするため、`portal={false}` を設定する（またはダイアログコンテンツ内にポータルする）必要があります。
- `Clear` と `Indicator` は `Trigger` の内側に配置してはならず、`Item`、`Group`、`Empty` は `List` の内側に配置する必要があります。開発ビルドではこれに反すると警告が出ます。

## Status

`NativeSelect`、`Select`（単一、複数、フォーム）、combobox 検索、非同期読み込み（`Select.LoadMore`）が利用可能です。このパッケージは以下の Overlay 型もエクスポートします。

| Export | From |
| --- | --- |
| `AnimationConfig` (type) | `@zealakit/overlay-react` |
| `AnimationDirection` (type) | `@zealakit/overlay-react` |
| `AnimationDirectionSetting` (type) | `@zealakit/overlay-react` |
| `AnimationEasing` (type) | `@zealakit/overlay-react` |
| `AnimationSetting` (type) | `@zealakit/overlay-react` |
| `CustomAnimationClasses` (type) | `@zealakit/overlay-react` |
| `DismissReason` (type) | `@zealakit/overlay-react` |
| `Placement` (type) | `@zealakit/ui-engine/position` |
| `ResolvedAnimationConfig` (type) | `@zealakit/overlay-react` |

## Agent Skill

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — React 向けのインストールおよびインポートルール。

## License

MIT © Zealakit
