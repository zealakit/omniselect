# @zealakit/omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Logic selection, collection, điều hướng bàn phím và lọc độc lập framework cho Zealakit Omniselect. Dùng trực tiếp cho tích hợp headless hoặc kết hợp với một adapter framework (`@zealakit/omniselect-react`, `@zealakit/omniselect-vue`, `@zealakit/omniselect-svelte`, `@zealakit/omniselect-vanilla`).

Core không render gì và không kèm CSS. Core có zero runtime dependency, khai báo `@zealakit/ui-engine` là peer dependency và không bao giờ import framework.

> **Note**
> Omniselect là bộ primitive headless tập trung cho Select và Combobox, xây dựng trên `@zealakit/ui-engine`. Không kèm CSS và không render markup có kiểu dáng, nên mọi quyết định visual đều thuộc về bạn. Virtualization, tùy chọn do người dùng tạo và component tag dựng sẵn chưa được triển khai.
>
> Omniselect không phải là bản thay thế cho một UI library hay design system đầy đủ. Hãy dùng khi bạn cần các primitive chọn giá trị có accessibility mà không phải kéo theo một bộ UI lớn, hoặc khi select trong thư viện hiện tại khó restyle.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

Zero runtime dependency; `@zealakit/ui-engine` là peer dependency để mọi package Zealakit trên trang dùng chung một layer stack và một live region.

## Public API

| Export | Purpose |
| --- | --- |
| `getGlobalState(name, create)` | State dùng chung toàn trang cho mọi bản core được đóng gói, lưu trên `globalThis` dưới khóa `Symbol.for` có version. |

Hiện chỉ có helper state dùng chung được export. Các module selection, collection và điều hướng sẽ xuất hiện cùng các bản release component.

## License

MIT © Zealakit
