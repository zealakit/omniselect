# @zealakit/omniselect-react

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.en-US.md) · [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.vi-VN.md) · [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.zh-CN.md) · [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ru-RU.md) · [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.es-ES.md) · [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ja-JP.md) · [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.lo-LA.md) · [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.fr-FR.md) · [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.de-DE.md)

Headless Select and Combobox for React. Style the parts with your own CSS and `data-*` state attributes — Omniselect ships no CSS, icons, or animations.

> **Note**
> Omniselect is a focused, headless set of primitives for Select and Combobox, built on `@zealakit/ui-engine`. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Virtualization, creatable options, and built-in tag components are not implemented.
>
> Omniselect is not a replacement for a full UI library or design system. Use it when you need accessible selection primitives without adopting a large kit, or when your current library's select is hard to restyle.

## Quick Install & Usage

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-react @zealakit/ui-engine
```

```tsx
import { NativeSelect } from "@zealakit/omniselect-react/native";

export function FruitSelect() {
  return (
    <NativeSelect.Root defaultValue="apple" name="fruit">
      <NativeSelect.Label>Fruit</NativeSelect.Label>
      <NativeSelect.Control>
        <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
        <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
      </NativeSelect.Control>
    </NativeSelect.Root>
  );
}
```

---

### 👉 [Read full documentation](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.en-US.md)

---

## License

MIT. See [LICENSE](https://github.com/zealakit/omniselect/blob/main/LICENSE).
