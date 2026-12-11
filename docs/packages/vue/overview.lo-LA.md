# @zealakit/omniselect-vue

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Select ແລະ Combobox ແບບ headless ສຳລັບ Vue. ທ່ານເປັນຜູ້ກຳນົດການຈັດຮູບແບບການສະແດງຜົນເອງ.

ຈັດຮູບແບບແຕ່ລະສ່ວນດ້ວຍ CSS ຂອງທ່ານເອງ ແລະ ຄຸນສົມບັດສະຖານະ `data-*`. Omniselect ບໍ່ໄດ້ມາພ້ອມ CSS, ໄອຄອນ ຫຼື ອະນິເມຊັນ.

> **Note**
> Omniselect ແມ່ນຊຸດ primitive ແບບ headless ທີ່ເນັ້ນໃສ່ Select ແລະ Combobox ເຊິ່ງສ້າງຂຶ້ນບົນ Zealakit Overlay. ມັນບໍ່ໄດ້ມາພ້ອມ CSS ແລະ ບໍ່ render markup ທີ່ມີການຈັດຮູບແບບ, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບລັກສະນະໄດ້ຢ່າງເຕັມທີ່. Virtualization, ຕົວເລືອກທີ່ຜູ້ໃຊ້ສ້າງເອງໄດ້ ແລະ component tag ໃນຕົວ ຍັງບໍ່ທັນໄດ້ພັດທະນາ.
>
> Omniselect ບໍ່ແມ່ນສິ່ງທີ່ມາແທນ UI library ຫຼື design system ແບບເຕັມຮູບແບບ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ primitive ການເລືອກທີ່ເຂົ້າເຖິງໄດ້ງ່າຍໂດຍບໍ່ຕ້ອງນຳເຂົ້າຊຸດ UI ຂະໜາດໃຫຍ່, ຫຼື ເມື່ອ select ໃນ library ປັດຈຸບັນຂອງທ່ານປັບແຕ່ງຮູບແບບໄດ້ຍາກ.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vue @zealakit/ui-engine
```

Peer dependencies: `@zealakit/omniselect` ແລະ `@zealakit/ui-engine` (ລວມທັງ peer ຂອງ framework ຖ້າມີ). ຮອງຮັບສະເພາະ ESM.

## NativeSelect

`<select>` ທີ່ມີຄວາມໝາຍທາງໂຄງສ້າງພ້ອມ label ທີ່ເຊື່ອມໂຍງ, ຄ່າແບບ object ແລະ ພຶດຕິກຳຟອມແບບ native. ນຳເຂົ້າຈາກ entry `/native` ເພື່ອບໍ່ໃຫ້ Overlay ຖືກລວມເຂົ້າໃນ bundle ຂອງທ່ານ.

### Quick start

```vue
<script setup lang="ts">
import { ref } from "vue";
import { NativeSelect } from "@zealakit/omniselect-vue/native";

const fruit = ref("apple");
</script>

<template>
  <NativeSelect.Root v-model="fruit" name="fruit">
    <NativeSelect.Label>Fruit</NativeSelect.Label>
    <NativeSelect.Control>
      <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
      <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
    </NativeSelect.Control>
    <NativeSelect.Indicator>▾</NativeSelect.Indicator>
  </NativeSelect.Root>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` (`v-model`) | `T \| null` (`T[]` with `multiple`) | — | ຄ່າທີ່ຖືກຄວບຄຸມ. |
| `defaultValue` | same | `null` (`[]`) | ຄ່າເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `@valueChange` | `(value) => void` | — | ເອີ້ນໃຊ້ທຸກຄັ້ງທີ່ຜູ້ໃຊ້ປ່ຽນຄ່າ ແລະ ເມື່ອ reset ຟອມ. |
| `multiple` | `boolean` | `false` | ເລືອກເປັນ array ແທນຄ່າດຽວ. |
| `itemToKey` | `(value) => string` | `String` | ຈັບຄູ່ຄ່າໄປຫາ `<option value>` ແລະ ຄ່າຟອມທີ່ສົ່ງອອກ. |
| `name`, `form`, `required`, `disabled`, `autocomplete` | native | — | ສົ່ງຕໍ່ໄປຫາ `<select>`. |
| `invalid` | `boolean` | `false` | ໝາຍວ່າຊ່ອງຂໍ້ມູນບໍ່ຖືກຕ້ອງຈາກພາຍນອກ, ເຊັ່ນ ຂໍ້ຜິດພາດຈາກ library ຟອມ: ກຳນົດ `data-invalid` ແລະ `aria-invalid`. ມັນຈະບໍ່ຖືກລຶບອອກເມື່ອມີການປ່ຽນແປງ. |
| default slot | `VNode[]` | — | ສ່ວນປະກອບຕ່າງໆ. Root ບໍ່ render ອົງປະກອບໃດໆ. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | ບໍ່ມີ | ຖືຄ່າ, props ຂອງຟອມ ແລະ ຊຸດຕົວເລືອກ. |
| `Label` | `label` | ເຊື່ອມໂຍງກັບ control. |
| `Control` | `select` | ອົງປະກອບດຽວທີ່ຮັບ focus ໄດ້. Props ອື່ນໆຈະຖືກສົ່ງຕໍ່. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`; ການປິດໃຊ້ງານກຸ່ມຈະປິດໃຊ້ງານຕົວເລືອກພາຍໃນ. |
| `Indicator` | `span` | ຊ່ອງປະດັບຕົກແຕ່ງ, `aria-hidden`. |

### Placeholder

Render option ທີ່ມີຄ່າເປັນ `null` ສຳລັບສະຖານະວ່າງ. Key ຂອງມັນແມ່ນ `""`, ແລະ control ຈະໄດ້ຮັບ `data-placeholder` ໃນຂະນະທີ່ມັນຖືກເລືອກ.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | ສະຖານະປິດໃຊ້ງານ. |
| `data-required` | Control, Label | ຊ່ອງຂໍ້ມູນທີ່ຈຳເປັນຕ້ອງປ້ອນ. |
| `data-invalid` | Control | ກຳນົດຫຼັງຈາກເຫດການ `invalid` ຂອງບຣາວເຊີ, ລຶບອອກເມື່ອປ່ຽນຄ່າ. |
| `data-placeholder` | Control | ຄ່າດຽວຍັງວ່າງຢູ່. |

## Select

Select ແບບກຳນົດເອງພ້ອມ popover ລອຍຕົວ, ສ້າງຂຶ້ນບົນ Overlay. ມັນໃຊ້ຮູບແບບ WAI-ARIA select-only combobox: focus ຈະຢູ່ທີ່ trigger ແລະ ລາຍການທີ່ຖືກໄຮໄລ້ຈະຖືກປະກາດຜ່ານ `aria-activedescendant`. ນຳເຂົ້າຈາກ entry `/select`.

### Quick start

```vue
<script setup lang="ts">
import { ref } from "vue";
import { Select } from "@zealakit/omniselect-vue/select";

const fruit = ref<string | null>("apple");
</script>

<template>
  <Select.Root v-model="fruit">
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
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` (`v-model`) | `T \| null` | — | ຄ່າທີ່ເລືອກ. ຖືກຄວບຄຸມເມື່ອກຳນົດຄ່າໄວ້. |
| `defaultValue` | `T \| null` | `null` | ຄ່າເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `@valueChange` | `(value) => void` | — | ເອີ້ນໃຊ້ເມື່ອຄ່າມີການປ່ຽນແປງ. |
| `open` (`v-model:open`) | `boolean` | — | ສະຖານະການເປີດທີ່ຖືກຄວບຄຸມ. |
| `defaultOpen` | `boolean` | `false` | ສະຖານະການເປີດເລີ່ມຕົ້ນ. |
| `@openChange` | `(open, reason) => void` | — | ເອີ້ນໃຊ້ພ້ອມສະຖານະໃໝ່ ແລະ ເຫດຜົນ: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` ຫຼື `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | ຈັບຄູ່ຄ່າໄປຫາ string key ທີ່ຄົງທີ່. ຄ່າເລີ່ມຕົ້ນ `String`. |
| `itemToString` | `(value: T) => string` | `String` | ປ້າຍຊື່ສຳລັບຄ່າທີ່ເລືອກເຊິ່ງລາຍການຂອງມັນຍັງບໍ່ໄດ້ mount. |
| `disabled`, `required` | `boolean` | `false` | ບລັອກການເປີດ ແລະ ການເລືອກ. |
| `invalid` | `boolean` | `false` | ໝາຍວ່າຊ່ອງຂໍ້ມູນບໍ່ຖືກຕ້ອງຈາກພາຍນອກ, ເຊັ່ນ ຂໍ້ຜິດພາດຈາກ library ຟອມ: ກຳນົດ `data-invalid` ແລະ `aria-invalid`. ມັນຈະບໍ່ຖືກລຶບອອກເມື່ອມີການປ່ຽນແປງ. |
| `closeOnSelect` | `boolean` | `true` | ປິດຫຼັງຈາກເລືອກ. |
| `allowsEmptyCollection` | `boolean` | `true` | ເມື່ອເປັນ `false`, popover ຈະບໍ່ເປີດຖ້າບໍ່ມີຫຍັງໃຫ້ສະແດງ. |
| `loop` | `boolean` | `false` | ວົນການນຳທາງດ້ວຍແປ້ນພິມເມື່ອຮອດຂອບ. |
| `placement` | `Placement` | `"bottom-start"` | ຕຳແໜ່ງ popover ທີ່ຕ້ອງການ. |
| `offset` | `number` | `4` | ໄລຍະຫ່າງລະຫວ່າງຈຸດຍຶດ ແລະ popover ເປັນ pixel. |
| `matchWidth` | `boolean` | `true` | ກຳນົດ `--omniselect-anchor-width` ເທິງ popover. |
| `portal` | `boolean \| Element` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ຖ້າສົ່ງ element ຈະ portal ໄປທີ່ນັ້ນ, `false` ຈະ render ຢູ່ກັບທີ່. |
| `children` | `VNode[]` | — | ສ່ວນປະກອບຕ່າງໆ. Root ບໍ່ render ອົງປະກອບໃດໆ. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | ບໍ່ມີ | ສະຖານະ, id ແລະ ຊຸດຕົວເລືອກ. |
| `Label` | `span` | ຊື່ສຳລັບການເຂົ້າເຖິງ, ຖືກອ້າງອີງໂດຍ trigger. |
| `Control` | `div` | ຈັດກຸ່ມ trigger ແລະ clear; popover ຈະຍຶດກັບສ່ວນນີ້. |
| `Trigger` | `button` | `role="combobox"`; ເປີດ/ປິດ popover ແລະ ຈັດການແປ້ນພິມ. |
| `Value` | `span` | ປ້າຍຊື່ທີ່ເລືອກ ຫຼື placeholder. |
| `Clear` | `button` | ລ້າງການເລືອກ. ວາງໄວ້ຂ້າງ trigger. |
| `Indicator` | `span` | ໄອຄອນປະດັບຕົກແຕ່ງ, `aria-hidden`. |
| `Popover` | `div` | ພື້ນຜິວລອຍຕົວພ້ອມ flip ແລະ shift, ປິດດ້ວຍ Escape ແລະ ການກົດດ້ານນອກ. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"` ທີ່ມີປ້າຍຊື່ຈາກ label ຂອງມັນ; `disabled` ຈະສົ່ງຜົນຕໍ່ລົງໄປ. |
| `Item` | `div` | `role="option"`; ຮັບ `value`, `disabled`, `textValue`. |
| `ItemIndicator` | `span` | Render ສະເພາະເມື່ອລາຍການຂອງມັນຖືກເລືອກ. |
| `Empty` | `div` | Render ເມື່ອບໍ່ມີຫຍັງໃຫ້ສະແດງ. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | ຮັກສາ popover ໄວ້ໃນ DOM (ແບບເຊື່ອງໄວ້) ໃນຂະນະທີ່ປິດ. |
| `Value` `placeholder` | `string` | — | ສະແດງເມື່ອຍັງບໍ່ໄດ້ເລືອກຫຍັງ. |
| `Clear` `label` | `string` | `"Clear selection"` | ຊື່ສຳລັບການເຂົ້າເຖິງຂອງປຸ່ມ Clear. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | ຄ່າຂອງຕົວເລືອກ; trigger ຈະສະແດງຂໍ້ຄວາມຂອງມັນ. ຂໍ້ຄວາມທີ່ໃຊ້ສຳລັບ Value ແລະ type-ahead. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | ເປີດຢູ່ລາຍການທີ່ເລືອກ, ລາຍການທຳອິດ ຫຼື ລາຍການສຸດທ້າຍ | ເລື່ອນໄຮໄລ້ |
| Home / End | ເປີດຢູ່ລາຍການທຳອິດ / ສຸດທ້າຍ | ໄປທີ່ລາຍການທຳອິດ / ສຸດທ້າຍ |
| PageDown / PageUp | — | ເລື່ອນເທື່ອລະສິບລາຍການ |
| Enter / Space | ເປີດ | ເລືອກລາຍການທີ່ໄຮໄລ້ຢູ່ |
| Alt+ArrowUp | — | ເລືອກລາຍການທີ່ໄຮໄລ້ຢູ່ແລ້ວປິດ |
| Tab | — | ເລືອກລາຍການທີ່ໄຮໄລ້ຢູ່, ປິດ ແລະ ຍ້າຍ focus ໄປຕໍ່ |
| Escape | — | ປິດ ແລະ ສົ່ງ focus ກັບຄືນໄປທີ່ trigger |
| ຕົວອັກສອນທີ່ພິມໄດ້ | ເລືອກລາຍການທີ່ກົງກັນ | ໄຮໄລ້ລາຍການທີ່ກົງກັນ |
| Backspace / Delete | ລ້າງຄ່າ, ເມື່ອມີ `Clear` mount ຢູ່ | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` ຫຼື `closed`. |
| `data-placeholder` | Trigger, Value | ຍັງບໍ່ໄດ້ເລືອກຫຍັງ. |
| `data-highlighted` | Item | ໄຮໄລ້ຈາກແປ້ນພິມ ຫຼື ຕົວຊີ້. |
| `data-selected`, `data-state` | Item | ຖືກເລືອກ (`checked`) ຫຼື ບໍ່. |
| `data-disabled` | Root parts, Item, Group | ສະຖານະປິດໃຊ້ງານ. |
| `data-side`, `data-align` | Popover | ຕຳແໜ່ງທີ່ຄຳນວນແລ້ວ. |
| `--omniselect-anchor-width` | Popover | ຄວາມກວ້າງຂອງ control, ສຳລັບ `matchWidth`. |
| `--omniselect-available-height` | Popover | ພື້ນທີ່ທີ່ເຫຼືອຢູ່ດ້ານຂອງ popover. |

### Combobox

ເພີ່ມ `Select.Input` ເພື່ອປ່ຽນ Select ໃຫ້ເປັນ combobox ທີ່ຄົ້ນຫາໄດ້ (ຮູບແບບ WAI-ARIA editable combobox ພ້ອມ list autocomplete). Input ຈະຮັບ `role="combobox"` ແລະ ຮັກສາ focus; trigger ຈະກາຍເປັນປຸ່ມທຳມະດາທີ່ມີປ້າຍຊື່ຈາກ `triggerLabel`. ລາຍການຕ່າງໆຈະຖືກກັ່ນຕອງເມື່ອຜູ້ໃຊ້ພິມ.

```vue
<Select.Root v-model="fruit">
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
| `inputValue`, `defaultInputValue` | `string` | `""` | ຂໍ້ຄວາມຄົ້ນຫາ. ຖືກຄວບຄຸມເມື່ອກຳນົດ `inputValue`. |
| `onInputChange` | `(text, reason) => void` | — | ເຫດຜົນ: `input`, `select`, `clear`, `close` ຫຼື `reset`. |
| `filter` | `FilterFn \| false` | contains | ຟັງຊັນ `(item, query) => boolean` ແບບກຳນົດເອງ, ຫຼື `false` ເພື່ອກັ່ນຕອງພາຍນອກ (ການຄົ້ນຫາແບບ async). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | ເປີດເມື່ອ input ໄດ້ຮັບ focus ຫຼື ໃນຂະນະທີ່ພິມ. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | ສິ່ງທີ່ input ສະແດງຫຼັງຈາກເລືອກ. |
| `restoreOnBlur` | `boolean` | `true` | ໃສ່ປ້າຍຊື່ທີ່ເລືອກກັບຄືນເມື່ອ input ເສຍ focus. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | ໄຮໄລ້ຜົນລັບທຳອິດໃນຂະນະທີ່ພິມ; ເລືອກຕົວທີ່ໄຮໄລ້ເມື່ອກົດ Tab. |
| `triggerLabel` | `string` | `"Show options"` | ຊື່ສຳລັບການເຂົ້າເຖິງຂອງ trigger ໃນໂໝດ combobox. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ການພິມ | ແກ້ໄຂຂໍ້ຄວາມ ແລະ ເປີດລາຍການ | ກັ່ນຕອງລາຍການ |
| ArrowDown / ArrowUp | ເປີດຢູ່ລາຍການທຳອິດ / ສຸດທ້າຍ | ເລື່ອນໄຮໄລ້ |
| Alt+ArrowDown | ເປີດໂດຍບໍ່ມີໄຮໄລ້ | — |
| Enter | ປ່ອຍໃຫ້ຟອມຈັດການ | ເລືອກລາຍການທີ່ໄຮໄລ້ຢູ່ |
| Escape | ລ້າງຂໍ້ຄວາມ | ປິດ ແລະ ຄືນຄ່າປ້າຍຊື່ທີ່ເລືອກ |
| Tab | — | ປິດ; ເລືອກສະເພາະເມື່ອມີ `autoSelectOnTab` |
| Space | ພິມຍະຫວ່າງ | ພິມຍະຫວ່າງ |

ການກັ່ນຕອງບໍ່ແຍກແຍະເຄື່ອງໝາຍວັນນະຍຸດ ແລະ ຕົວພິມໃຫຍ່-ນ້ອຍ. ລາຍການທີ່ຖືກກັ່ນຕອງອອກຍັງຄົງລົງທະບຽນຢູ່ແຕ່ບໍ່ render ຫຍັງ, ແລະ ກຸ່ມທີ່ບໍ່ມີລາຍການກົງກັນຈະເຊື່ອງຕົວເອງ. ໃນລະຫວ່າງການພິມ IME, ປຸ່ມ ແລະ ການກັ່ນຕອງຈະລໍຖ້າໃຫ້ການປະກອບຄຳສຳເລັດກ່ອນ. Server ຈະ render markup ແບບ select-only, ແລະ effect ທຳອິດໃນ client ຈະປ່ຽນໄປເປັນຄວາມໝາຍຂອງ combobox.

### Popover search

ວາງ `Select.Input` ໄວ້ພາຍໃນ `Select.Popover`, ຢູ່ເທິງລາຍການ, ເພື່ອໃຫ້ມີຊ່ອງຄົ້ນຫາຝັງຢູ່ໃນ dropdown. Trigger ຍັງຄົງເປັນ select control ທຳມະດາ (placeholder, ຄ່າ ຫຼື chip). ການເປີດ popover ຈະ focus ໄປທີ່ input, ປຸ່ມລູກສອນ ແລະ Enter ເຮັດວຽກໃນຂະນະທີ່ພິມ, ຊ່ອງຄົ້ນຫາຈະເລີ່ມຕົ້ນວ່າງເປົ່າ ແລະ ຖືກລ້າງທຸກຄັ້ງທີ່ປິດ, ແລະ ການເລືອກຈະບໍ່ເຮັດໃຫ້ມັນເລື່ອນ. Input ເປັນເຈົ້າຂອງ `role="combobox"` ໃນຂະນະທີ່ trigger ຮັກສາປ້າຍຊື່ ແລະ ຄ່າຂອງມັນໄວ້, Backspace ໃນຊ່ອງຈະບໍ່ລຶບ chip, ແລະ focus ຈະກັບຄືນໄປທີ່ trigger ເມື່ອປິດ. ໃນ combobox ແບບ inline, ການກົດບ່ອນໃດກໍໄດ້ເທິງ control (ທີ່ບໍ່ແມ່ນປຸ່ມ ຫຼື input) ຈະ focus ໄປທີ່ input ແລະ ເປີດລາຍການ. ຈັດຮູບແບບ control ເປັນ container ຂອບມົນອັນດຽວ, ໃຊ້ `--omniselect-anchor-width` ສຳລັບຄວາມກວ້າງຂອງ popover, ແລະ ກຳນົດໃຫ້ຊ່ອງຄົ້ນຫາເປັນ `position: sticky`; ຕົວຢ່າງສະແດງໃຫ້ເຫັນທັງໝົດນີ້.

```vue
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

ກຳນົດ `multiple` ເພື່ອເລືອກເປັນ array ຂອງຄ່າ. ລາຍການຈະຍັງຄົງເປີດຢູ່ຫຼັງຈາກເລືອກ, `Value` ຈະເຊື່ອມຕໍ່ປ້າຍຊື່ຕ່າງໆເຂົ້າກັນ, ແລະ `Value` ຍັງເປີດເຜີຍລາຍການທີ່ເລືອກເພື່ອໃຫ້ທ່ານສາມາດ render chip ໄດ້. ຮູບແບບນີ້ແມ່ນ multiselectable listbox ຂອງ APG: `aria-multiselectable` ເທິງ list ແລະ `aria-selected` ເທິງແຕ່ລະ item.

```vue
<Select.Root v-model="fruits" multiple name="fruits">
  <Select.Control>
    <Select.Trigger>
      <Select.Value placeholder="Pick fruit" v-slot="{ items, remove }">
        <span v-for="item in items" :key="item.key" @click="remove(item.value)">{{ item.label }} ×</span>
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
| `multiple` | `boolean` | `false` | ເລືອກເປັນ array ຂອງຄ່າ; `closeOnSelect` ມີຄ່າເລີ່ມຕົ້ນເປັນ `false`. |
| `maxSelected` | `number` | — | ປິດໃຊ້ງານລາຍການທີ່ເຫຼືອເມື່ອເລືອກຄົບຈຳນວນນີ້ແລ້ວ. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | ການປະກາດແບບສຸພາບຜ່ານ live-region ເມື່ອເພີ່ມ ຫຼື ລຶບ; ຂຽນທັບຂໍ້ຄວາມສຳລັບ i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | ເປີດ | ເປີດ/ປິດການເລືອກລາຍການທີ່ໄຮໄລ້ ແລະ ເປີດລາຍການຄ້າງໄວ້ |
| Shift+ArrowDown / Shift+ArrowUp | — | ເລື່ອນ ແລະ ເພີ່ມລາຍການເຂົ້າໃນການເລືອກ |
| Ctrl+A / Cmd+A | — | ເລືອກທຸກລາຍການທີ່ເຫັນໄດ້ (ເມື່ອບໍ່ມີ `maxSelected`) |
| Backspace | ລຶບຄ່າສຸດທ້າຍເມື່ອ input ວ່າງ (combobox) | ລຶບຄ່າສຸດທ້າຍເມື່ອ input ວ່າງ (combobox) |

### Forms

ການກຳນົດ `name` (ຫຼື `required`) ຈະເພີ່ມ `<select>` ແບບ native ທີ່ເຊື່ອງໄວ້ທາງສາຍຕາພາຍໃນ Root, ດັ່ງນັ້ນຄ່າຈະເຂົ້າຮ່ວມໃນການສົ່ງ `<form>`, `FormData`, ການກວດສອບເງື່ອນໄຂ ແລະ ການ reset ຟອມຄືກັນກັບ `NativeSelect`. ຫຼາຍຄ່າຈະຖືກສົ່ງເປັນລາຍການທີ່ຊ້ຳກັນ.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | ຊື່ຊ່ອງຂໍ້ມູນ ແລະ id ຂອງ `<form>` ທີ່ເປັນເຈົ້າຂອງ. |
| `required` | `boolean` | `false` | ບລັອກການສົ່ງຟອມເມື່ອຍັງບໍ່ໄດ້ເລືອກຫຍັງ; trigger ຈະໄດ້ຮັບ `data-invalid` ແລະ focus. |
| `value` in FormData | keys | — | ແຕ່ລະຄ່າຈະຖືກສົ່ງເປັນ string ຈາກ `itemToKey`. |

ເມື່ອໃຊ້ `Select.Input`, ການເລືອກຈະລ້າງ input ແລະ ເປີດລາຍການຄ້າງໄວ້ໂດຍຄ່າເລີ່ມຕົ້ນ (`selectionBehavior="clear-input"`). ການ reset ຟອມຈະຄືນຄ່າ `defaultValue` (ແບບຄວບຄຸມ: ມັນຈະເອີ້ນ `onValueChange` ດ້ວຍຄ່ານັ້ນ). ການ autofill ຜ່ານຊ່ອງທີ່ເຊື່ອງໄວ້ຈະຈັບຄູ່ key ກັບຄືນໄປເປັນຄ່າ ແລະ ຂ້າມ key ທີ່ບໍ່ຮູ້ຈັກ.

### Async loading

`Select.LoadMore` ແມ່ນຕົວກວດຈັບສຳລັບຂໍ້ມູນທີ່ແບ່ງໜ້າ. ວາງມັນໄວ້ທ້າຍສຸດພາຍໃນ `Select.List`; ມັນຈະເອີ້ນ `onLoadMore` ເມື່ອເລື່ອນເຂົ້າມາໃນມຸມມອງ (ຫຼື ເມື່ອແປ້ນພິມໄປຮອດລາຍການສຸດທ້າຍ) ໃນຂະນະທີ່ລາຍການເປີດຢູ່, `hasMore` ເປັນ `true` ແລະ `isLoading` ເປັນ `false`. Library ຈະບໍ່ດຶງຂໍ້ມູນເອງ: ທ່ານເປັນຜູ້ຄວບຄຸມ request, ສະຖານະໜ້າ ແລະ debounce.

```vue
<Select.List>
  <Select.Item v-for="item in items" :key="item.id" :value="item.id">{{ item.name }}</Select.Item>
  <Select.LoadMore :is-loading="isFetching" :has-more="hasNextPage" @load-more="fetchNextPage">
    Loading…
  </Select.LoadMore>
</Select.List>
```

### LoadMore props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isLoading` | `boolean` | **required** | ກຳລັງດຶງຂໍ້ມູນໜ້າຢູ່. |
| `hasMore` | `boolean` | **required** | ມີໜ້າຕໍ່ໄປອີກ. |
| `onLoadMore` | `() => void` | **required** | ດຶງຂໍ້ມູນໜ້າຕໍ່ໄປ. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | ໄລຍະໂຫຼດລ່ວງໜ້າອ້ອມ container ທີ່ເລື່ອນໄດ້. |
| `...div props` | — | — | ສົ່ງຕໍ່ໄປຫາຕົວກວດຈັບ, ເຊິ່ງມີ `aria-hidden`. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | ກຳລັງໂຫຼດໜ້າຢູ່. |
| `data-has-more` | LoadMore | ມີໜ້າຕໍ່ໄປອີກ. |
| `aria-busy` | List | ກຳລັງໂຫຼດໜ້າຢູ່. |

ຄຳຮ້ອງຂໍທີ່ຊ້ຳກັນຈະຖືກບລັອກໃນຂະນະທີ່ `isLoading` ເປັນ `true`. ເມື່ອໂຫຼດໜ້າສຳເລັດແລ້ວ ແລະ ຕົວກວດຈັບຍັງຄົງເຫັນຢູ່ (ໜ້າສັ້ນ), ໜ້າຕໍ່ໄປຈະໂຫຼດໂດຍບໍ່ຕ້ອງເລື່ອນອີກ. ລາຍການຈະຖືກເພີ່ມເຂົ້າໄປໂດຍບໍ່ຍ້າຍໄຮໄລ້, ຕຳແໜ່ງການເລື່ອນ ຫຼື focus. List ຈະໄດ້ຮັບ `aria-busy` ໃນຂະນະທີ່ໂຫຼດ, `Empty` ຈະລໍຖ້າຈົນກວ່າການໂຫຼດຈະສິ້ນສຸດ, ແລະ live region ຈະປະກາດຄວາມຄືບໜ້າ (ຂຽນທັບດ້ວຍ `messages.loading` ແລະ `messages.loaded`). ສຳລັບການຄົ້ນຫາແບບ async, ໃຫ້ໃຊ້ `filter={false}` ຮ່ວມກັບ `onInputChange` ແລະ `LoadMore`; ຄ່າທີ່ເລືອກຈະຮັກສາປ້າຍຊື່ໄວ້ຜ່ານ `itemToString`.

### Notes

- ລາຍການຈະລົງທະບຽນໃນຂະນະທີ່ popover ຖືກ mount. ກ່ອນທີ່ມັນຈະເປີດ, ຄ່າທີ່ເລືອກຈະບໍ່ມີປ້າຍຊື່: ສົ່ງ `itemToString` ເຂົ້າໄປ, ຫຼື ກຳນົດ `forceMount` ເທິງ `Popover` ເພື່ອໃຫ້ລາຍການຍັງຄົງລົງທະບຽນຢູ່ (ວິທີນີ້ຍັງຊ່ວຍໃຫ້ type-ahead ເຮັດວຽກໃນຂະນະທີ່ປິດໄດ້ນຳ).
- `Popover` ຈະຍັງຄົງ mount ຢູ່ກັບ `data-state="closed"` ຈົນກວ່າ CSS exit animation ຈະສິ້ນສຸດ, ດັ່ງນັ້ນໃຫ້ເຮັດອະນິເມຊັນດ້ວຍ CSS ທຳມະດາ.
- Escape ແລະ ການກົດດ້ານນອກຈະຜ່ານ shared layer stack ຂອງ Overlay. Select ທີ່ຢູ່ພາຍໃນ Overlay `Dialog` ຈະປິດກ່ອນເມື່ອກົດ Escape. ພາຍໃນ modal Dialog, ໃຫ້ກຳນົດ `portal={false}` (ຫຼື portal ເຂົ້າໄປໃນເນື້ອຫາຂອງ dialog), ເພາະວ່າ modal ຈະເຮັດໃຫ້ອົງປະກອບລູກອື່ນໆຂອງ body ເປັນ inert.
- `Clear` ແລະ `Indicator` ຕ້ອງບໍ່ຢູ່ພາຍໃນ `Trigger`, ແລະ `Item`, `Group`, `Empty` ຕ້ອງຢູ່ພາຍໃນ `List`; development build ຈະແຈ້ງເຕືອນຖ້າເຮັດຜິດ.

## Status

`NativeSelect`, `Select` (ເລືອກດຽວ, ເລືອກຫຼາຍ, ຟອມ), ການຄົ້ນຫາ combobox ແລະ ການໂຫຼດແບບ async (`Select.LoadMore`) ພ້ອມໃຊ້ງານແລ້ວ. Package ນີ້ຍັງ export type ຂອງ Overlay ດ້ານລຸ່ມນຳ.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vue` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — ກົດລະບຽບການຕິດຕັ້ງ ແລະ ການນຳເຂົ້າສຳລັບ Vue.

## License

MIT © Zealakit
