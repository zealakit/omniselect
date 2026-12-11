# Zealakit Omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Primitive Select ແລະ Combobox ແບບ headless ສຳລັບສ້າງ UI ການເລືອກໃນ Vanilla TypeScript, React, Vue ແລະ Svelte.

- **Core** — `@zealakit/omniselect`, ແພັກເກດ logic headless ທີ່ໃຊ້ຮ່ວມກັນສຳລັບ selection, collection, ການນຳທາງດ້ວຍແປ້ນພິມ ແລະ ການກັ່ນຕອງ. ໃຊ້ໂດຍກົງ ຫຼື ຈັບຄູ່ກັບ adapter.
- **Adapters** — ແພັກເກດ React, Vue, Svelte ແລະ Vanilla. ແຕ່ລະອັນລອຍ listbox ເທິງ `@zealakit/ui-engine` (layers ແລະ `/position`) ສຳລັບການຈັດຕຳແໜ່ງ ແລະ ການປິດ.
- **ປອດໄພຕໍ່ SSR** — ການ import ແພັກເກດຈະບໍ່ແຕະຕ້ອງຕົວແປ global ຂອງບຣາວເຊີເລີຍ.

Omniselect ຈັດການສະເພາະສະຖານະການເລືອກ, ການນຳທາງດ້ວຍແປ້ນພິມ, ຄຸນສົມບັດ accessibility ແລະ ການເຊື່ອມຕໍ່ popover ເທິງ engine. ມັນບໍ່ໄດ້ແຖມ style, theme ຫຼື icon.

> **Note**
> Omniselect ແມ່ນຊຸດ primitive headless ທີ່ເນັ້ນໃສ່ Select ແລະ Combobox, ສ້າງເທິງ `@zealakit/ui-engine`. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບແບບໄດ້ຢ່າງເຕັມທີ່. Virtualization, ຕົວເລືອກທີ່ຜູ້ໃຊ້ສ້າງເອງໄດ້ ແລະ ອົງປະກອບ tag ໃນຕົວຍັງບໍ່ທັນໄດ້ພັດທະນາ.
>
> Omniselect ບໍ່ແມ່ນຕົວແທນໃຫ້ແກ່ UI library ຫຼື design system ທີ່ສົມບູນ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ primitive ການເລືອກທີ່ເຂົ້າເຖິງໄດ້ໂດຍບໍ່ຕ້ອງນຳເອົາຊຸດ UI ຂະໜາດໃຫຍ່ເຂົ້າມາ, ຫຼື ເມື່ອ select ໃນ library ປັດຈຸບັນປັບ style ຍາກ.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/omniselect` | Headless core (ບໍ່ຂຶ້ນກັບ framework) | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md) |
| `@zealakit/omniselect-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.lo-LA.md) |
| `@zealakit/omniselect-react` | React 18 / 19 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.lo-LA.md) |
| `@zealakit/omniselect-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.lo-LA.md) |
| `@zealakit/omniselect-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.lo-LA.md) |

ຕິດຕັ້ງ `@zealakit/omniselect`, adapter ຂອງ framework ທ່ານ ແລະ `@zealakit/ui-engine` (ເຊິ່ງທັງ core ແລະ ທຸກ adapter ປະກາດເປັນ **peer** ເພື່ອໃຫ້ທຸກແພັກເກດ Zealakit ໃນໜ້າເວັບໃຊ້ layer stack ແລະ live region ອັນດຽວກັນ). ຫຼື ຕິດຕັ້ງສະເພາະ `@zealakit/omniselect` ແລະ `@zealakit/ui-engine` ໂດຍກົງເພື່ອໃຊ້ແບບ headless.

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

ໂຟນເດີ [`examples/`](https://github.com/zealakit/omniselect/blob/main/examples) ມີໂປຣເຈັກການເຊື່ອມຕໍ່ທີ່ແລ່ນໄດ້ສຳລັບ Vanilla, React, Vue, Svelte ແລະ Next.js. ພວກມັນ import ແພັກເກດ workspace ທີ່ build ແລ້ວ, ສະນັ້ນໃຫ້ build ກ່ອນ. ແຕ່ລະຕົວຢ່າງສະແດງ `NativeSelect` ແລະ `Select`, ພ້ອມກັບ form ທີ່ມີການກວດສອບ (react-hook-form + zod, vee-validate + zod, TanStack Form + zod ຫຼື `FormData` + zod ທຳມະດາ).

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Specs

- [ຄູ່ມືການຍ້າຍລະບົບ (1.0.0)](https://github.com/zealakit/omniselect/blob/main/docs/specs/migration/migration.lo-LA.md) — ການອັບເກຣດຈາກ `@zealakit/overlay-*` ມາເປັນ `@zealakit/ui-engine`.

## Agent Skills

ເພີ່ມ skill ການເຊື່ອມຕໍ່ສຳລັບ framework ຂອງທ່ານໄປຍັງໂຟນເດີ skills ຂອງ agent:

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — ກົດລະບຽບການຕິດຕັ້ງ ແລະ import ສຳລັບ React.
- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — ກົດລະບຽບການຕິດຕັ້ງ ແລະ import ສຳລັບ Vue.
- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — ກົດລະບຽບການຕິດຕັ້ງ ແລະ import ສຳລັບ Svelte.
- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — ກົດລະບຽບການຕິດຕັ້ງ ແລະ import ສຳລັບ Vanilla.

## License

MIT © Zealakit
