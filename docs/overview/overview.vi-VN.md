# Zealakit Omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Các primitive Select và Combobox headless để xây dựng giao diện chọn giá trị bằng Vanilla TypeScript, React, Vue và Svelte.

- **Core** — `@zealakit/omniselect`, package logic headless dùng chung cho selection, collection, điều hướng bàn phím và lọc. Dùng trực tiếp hoặc kết hợp với một adapter.
- **Adapters** — các package React, Vue, Svelte và Vanilla. Mỗi adapter nổi listbox trên `@zealakit/ui-engine` (layer và `/position`) để định vị và đóng.
- **An toàn với SSR** — import package không bao giờ chạm vào biến toàn cục của trình duyệt.

Omniselect chỉ xử lý trạng thái chọn, điều hướng bàn phím, thuộc tính accessibility và kết nối popover trên engine. Không kèm style, theme hay icon.

> **Note**
> Omniselect là bộ primitive headless tập trung cho Select và Combobox, xây dựng trên `@zealakit/ui-engine`. Không kèm CSS và không render markup có kiểu dáng, nên mọi quyết định visual đều thuộc về bạn. Virtualization, tùy chọn do người dùng tạo và component tag dựng sẵn chưa được triển khai.
>
> Omniselect không phải là bản thay thế cho một UI library hay design system đầy đủ. Hãy dùng khi bạn cần các primitive chọn giá trị có accessibility mà không phải kéo theo một bộ UI lớn, hoặc khi select trong thư viện hiện tại khó restyle.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/omniselect` | Core headless (độc lập framework) | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md) |
| `@zealakit/omniselect-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.vi-VN.md) |
| `@zealakit/omniselect-react` | React 18 / 19 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.vi-VN.md) |
| `@zealakit/omniselect-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.vi-VN.md) |
| `@zealakit/omniselect-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.vi-VN.md) |

Hãy cài `@zealakit/omniselect`, adapter cho framework của bạn và `@zealakit/ui-engine` (thứ cả core và mọi adapter khai báo là **peer** để mọi package Zealakit trên trang dùng chung một layer stack và một live region). Hoặc cài trực tiếp `@zealakit/omniselect` và `@zealakit/ui-engine` để dùng headless.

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

Thư mục [`examples/`](https://github.com/zealakit/omniselect/blob/main/examples) chứa các dự án tích hợp chạy được cho Vanilla, React, Vue, Svelte và Next.js. Các dự án này import các package workspace đã build, nên hãy build trước. Mỗi ví dụ minh họa một `NativeSelect` và một `Select`, cùng một form có validation (react-hook-form + zod, vee-validate + zod, TanStack Form + zod hoặc `FormData` + zod thuần).

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Specs

- [Hướng dẫn chuyển đổi (1.0.0)](https://github.com/zealakit/omniselect/blob/main/docs/specs/migration/migration.vi-VN.md) — nâng cấp từ `@zealakit/overlay-*` lên `@zealakit/ui-engine`.

## Agent Skills

Thêm skill tích hợp cho framework của bạn vào thư mục skills của agent:

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — quy tắc cài đặt và import cho React.
- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — quy tắc cài đặt và import cho Vue.
- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — quy tắc cài đặt và import cho Svelte.
- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — quy tắc cài đặt và import cho Vanilla.

## License

MIT © Zealakit
