# Migration guide — omniselect 1.0.0 (engine, no overlay)

Omniselect `1.0.0-beta.3` 改为在 `@zealakit/ui-engine` 上浮动 listbox（决策 X4），而不再使用已发布的 `@zealakit/overlay-*` 适配器。组件 API 保持不变；peer 依赖、部分重新导出以及两项行为发生了变化。

## 1. Install the engine as a peer

```bash
npm i @zealakit/omniselect @zealakit/ui-engine @zealakit/omniselect-react
```

- `@zealakit/omniselect` 与 `@zealakit/ui-engine` 为 **peer** 依赖（`^1.0.0-beta.3`）：每个应用只需安装一次 `@zealakit/ui-engine`，以便所有 Zealakit 包共享同一个 layer stack 与同一个 live region。
- 如果 omniselect 是唯一需要 `@zealakit/overlay-*` 的包，请**移除 `@zealakit/overlay-*`**。现在没有任何 omniselect 适配器依赖 overlay，依赖图中也不再存在 `@zealakit/overlay`。

## 2. Re-exports that moved

| Before | After |
| --- | --- |
| 从 `@zealakit/overlay-<fw>` 重新导出的 `DismissReason` | `SelectDismissReason`（omniselect 自身的四种原因）。`DismissReason` 仍作为其**已弃用别名**存在，因此 `import type { DismissReason }` 仍可编译 |
| 从 overlay 重新导出的 `Placement` | 来自 `@zealakit/ui-engine/position` 的 `Placement`（你的导入路径不变：适配器仍会重新导出该类型） |
| `Animation*` 类型 | 原有位置仍会重新导出，但没有任何 omniselect prop 使用它们。退出动画仅通过 CSS 实现 |

## 3. Behaviour changes

- **生成的 ID** 变为 `zealakit-omniselect-N`，而非 `omniselect-N`。`aria-controls` 和 `aria-activedescendant` 仍指向正确的元素。
- **屏幕阅读器播报**（多选模式）通过 engine 的单个 polite live region 进行，而不再在每个 Select 内部渲染区域。`data-part="live-region"` 元素仍会渲染但为空且已弃用；消息现在会在 7 秒后清除。如果你曾为该元素设置样式或查询它，请停止使用。
- **Escape 与外部点击**由 engine 的 layer stack 决定。按一次 Escape 关闭一层——位于 overlay Dialog（当 overlay 也接入 engine 后）内部的 Select 会先关闭，而在 Dialog 内部但 Select 外部点击时仅关闭 Select。
- **重音折叠（accent folding）**现已在所有位置（过滤与 typeahead）包含越南语 `đ`，与其他所有 Zealakit 包保持一致：`"dau"` 可匹配 `"Đậu"`。

## 4. What did not change

- 公开的组件与 prop 接口（`Select.Root/Control/Trigger/Value/Popover/List/Item/…`、`NativeSelect`）。
- `closeOnSelect`、`openOnFocus`、`openOnInput`、`selectionBehavior`、`loop`、`matchWidth`、`portal`、`placement`、`offset` 及其他所有 prop。
- 纯 CSS 退出动画：当没有动画时 popover 会同步隐藏，当存在动画时会等待 `animationend`/`transitionend`。

## 5. Verify your app

1. `npm ls @zealakit/overlay` 无任何输出。
2. `npm ls @zealakit/ui-engine` 仅输出一个副本。
3. 键盘：打开 Select，按一次 Escape——仅关闭 Select。
4. 屏幕阅读器：多选模式下每次增删仍只播报一次。
