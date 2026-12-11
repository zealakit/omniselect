# @zealakit/omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Logic ການເລືອກ, collection, ການນຳທາງດ້ວຍແປ້ນພິມ ແລະ ການກັ່ນຕອງແບບບໍ່ຂຶ້ນກັບ framework ສຳລັບ Zealakit Omniselect. ໃຊ້ໂດຍກົງສຳລັບການເຊື່ອມຕໍ່ແບບ headless ຫຼື ຈັບຄູ່ກັບໜຶ່ງໃນ adapter ຂອງ framework (`@zealakit/omniselect-react`, `@zealakit/omniselect-vue`, `@zealakit/omniselect-svelte`, `@zealakit/omniselect-vanilla`).

Core ບໍ່ render ຫຍັງເລີຍ ແລະ ບໍ່ແຖມ CSS. ມັນມີ zero runtime dependency, ປະກາດ `@zealakit/ui-engine` ເປັນ peer dependency ແລະ ບໍ່ເຄີຍ import framework ໃດໆ.

> **Note**
> Omniselect ແມ່ນຊຸດ primitive headless ທີ່ເນັ້ນໃສ່ Select ແລະ Combobox, ສ້າງເທິງ `@zealakit/ui-engine`. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບແບບໄດ້ຢ່າງເຕັມທີ່. Virtualization, ຕົວເລືອກທີ່ຜູ້ໃຊ້ສ້າງເອງໄດ້ ແລະ ອົງປະກອບ tag ໃນຕົວຍັງບໍ່ທັນໄດ້ພັດທະນາ.
>
> Omniselect ບໍ່ແມ່ນຕົວແທນໃຫ້ແກ່ UI library ຫຼື design system ທີ່ສົມບູນ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ primitive ການເລືອກທີ່ເຂົ້າເຖິງໄດ້ໂດຍບໍ່ຕ້ອງນຳເອົາຊຸດ UI ຂະໜາດໃຫຍ່ເຂົ້າມາ, ຫຼື ເມື່ອ select ໃນ library ປັດຈຸບັນປັບ style ຍາກ.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

Zero runtime dependency; `@zealakit/ui-engine` ເປັນ peer dependency ເພື່ອໃຫ້ທຸກແພັກເກດ Zealakit ໃນໜ້າເວັບໃຊ້ layer stack ແລະ live region ອັນດຽວກັນ.

## Public API

| Export | Purpose |
| --- | --- |
| `getGlobalState(name, create)` | State ລະດັບໜ້າເວັບທີ່ໃຊ້ຮ່ວມກັນໂດຍທຸກສຳເນົາ core ທີ່ bundle ໄວ້, ເກັບໄວ້ເທິງ `globalThis` ພາຍໃຕ້ key `Symbol.for` ທີ່ມີ version. |

ປະຈຸບັນມີພຽງຕົວຊ່ວຍ state ທີ່ໃຊ້ຮ່ວມກັນເທົ່ານັ້ນທີ່ຖືກ export. Module selection, collection ແລະ ການນຳທາງຈະມາພ້ອມກັບການອອກ component ລຸ້ນຕໍ່ໄປ.

## License

MIT © Zealakit
