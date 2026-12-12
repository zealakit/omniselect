# Migration guide — omniselect 1.0.0 (engine, no overlay)

Omniselect `1.0.0-beta.3` では、公開されていた `@zealakit/overlay-*` アダプターの代わりに `@zealakit/ui-engine`（決定 X4）上でリストボックスをフローティング表示します。コンポーネント API は変わりませんが、peer 依存、一部の再エクスポート、および 2 つの挙動が変更されました。

## 1. Install the engine as a peer

```bash
npm i @zealakit/omniselect @zealakit/ui-engine @zealakit/omniselect-react
```

- `@zealakit/omniselect` と `@zealakit/ui-engine` は **peer**（`^1.0.0-beta.3`）です。ページ上のすべての Zealakit パッケージが 1 つのレイヤースタックと 1 つのライブリージョンを共有できるよう、アプリごとに 1 回 `@zealakit/ui-engine` をインストールしてください。
- omniselect だけが `@zealakit/overlay-*` を必要としていた場合は **削除してください**。omniselect アダプターはもう overlay に依存しておらず、依存グラフに `@zealakit/overlay` は存在しません。

## 2. Re-exports that moved

| Before | After |
| --- | --- |
| `@zealakit/overlay-<fw>` から再エクスポートされていた `DismissReason` | `SelectDismissReason`（omniselect 独自の 4 つの理由）。`DismissReason` は**非推奨のエイリアス**として残っているため、`import type { DismissReason }` は引き続きコンパイルできます |
| overlay から再エクスポートされていた `Placement` | `@zealakit/ui-engine/position` の `Placement`（インポートパスは変わりません：アダプターが引き続きこの型を再エクスポートします） |
| `Animation*` 型 | 以前存在した場所では引き続き再エクスポートされますが、omniselect の prop では使用されません。終了アニメーションは CSS のみで行われます |

## 3. Behaviour changes

- **生成される ID** が `omniselect-N` ではなく `zealakit-omniselect-N` になりました。`aria-controls` と `aria-activedescendant` は引き続き正しい要素を指します。
- **アナウンス**（multiple モード）は各 Select 内のリージョンではなく、engine の単一の polite ライブリージョンを経由します。`data-part="live-region"` 要素は引き続きレンダリングされますが空で非推奨となっており、メッセージは 7 秒後にクリアされます。この要素をスタイリングまたは参照していた場合は削除してください。
- **Escape と外部クリック** は engine のレイヤースタックで判定されます。1 回の Escape で 1 つのレイヤーが閉じます — overlay の Dialog（overlay も engine に対応後）内にある Select は先に閉じ、Dialog 内かつ Select 外のクリックでは Select のみが閉じます。
- **アクセント折りたたみ（accent folding）** が他のすべての Zealakit パッケージと同様に、すべての箇所（フィルターと typeahead）でベトナム語の `đ` に対応しました：`"dau"` が `"Đậu"` に一致します。

## 4. What did not change

- 公開コンポーネントおよび prop の仕様（`Select.Root/Control/Trigger/Value/Popover/List/Item/…`、`NativeSelect`）。
- `closeOnSelect`、`openOnFocus`、`openOnInput`、`selectionBehavior`、`loop`、`matchWidth`、`portal`、`placement`、`offset` およびその他の prop。
- CSS のみの終了アニメーション：アニメーションがない場合はポップオーバーが同期的に非表示になり、ある場合は `animationend`/`transitionend` を待機します。

## 5. Verify your app

1. `npm ls @zealakit/overlay` が何も出力しないこと。
2. `npm ls @zealakit/ui-engine` が 1 つだけ出力されること。
3. キーボード：Select を開いて Escape を 1 回押し、Select のみが閉じること。
4. スクリーンリーダー：multi-select の追加/削除が変更ごとに 1 回アナウンスされること。
