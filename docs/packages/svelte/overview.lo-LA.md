# @zealakit/omniselect-svelte

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Select ແລະ Combobox ແບບ headless ສຳລັບ Svelte. ທ່ານເປັນຜູ້ກຳນົດຮູບແບບການສະແດງຜົນເອງ.

ຕົກແຕ່ງແຕ່ລະສ່ວນດ້ວຍ CSS ຂອງທ່ານເອງ ແລະ ແອັດທຣິບິວສະຖານະ `data-*`. Omniselect ບໍ່ໄດ້ແຖມ CSS, ໄອຄອນ ຫຼື ແອນິເມຊັນມາໃຫ້.

> **Note**
> Omniselect ແມ່ນຊຸດ primitive ແບບ headless ທີ່ເນັ້ນໃສ່ Select ແລະ Combobox, ສ້າງຂຶ້ນເທິງ Zealakit Overlay. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມໜ້າຕາໄດ້ຢ່າງເຕັມທີ່. Virtualization, ຕົວເລືອກທີ່ສ້າງຂຶ້ນໃໝ່ໄດ້ ແລະ component ແທັກໃນຕົວຍັງບໍ່ທັນໄດ້ພັດທະນາ.
>
> Omniselect ບໍ່ແມ່ນສິ່ງທົດແທນ UI library ຫຼື design system ແບບເຕັມຮູບແບບ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ primitive ການເລືອກທີ່ຮອງຮັບ accessibility ໂດຍບໍ່ຕ້ອງຕິດຕັ້ງຊຸດ UI ຂະໜາດໃຫຍ່, ຫຼື ເມື່ອ select ໃນ library ປັດຈຸບັນຂອງທ່ານປັບແຕ່ງ style ໄດ້ຍາກ.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-svelte @zealakit/ui-engine
```

Peer dependencies: `@zealakit/omniselect` ແລະ `@zealakit/ui-engine` (ພ້ອມກັບ peer ຂອງ framework ຖ້າມີ). ຮອງຮັບສະເພາະ ESM.

## NativeSelect

`<select>` ທີ່ຖືກຕ້ອງຕາມຄວາມໝາຍພ້ອມ label ທີ່ເຊື່ອມໂຍງ, ຄ່າແບບ object ແລະ ພຶດຕິກຳ form ດັ້ງເດີມ. ນຳເຂົ້າຈາກ entry `/native` ເພື່ອບໍ່ໃຫ້ລວມ Overlay ເຂົ້າໃນ bundle ຂອງທ່ານ.

### Quick start

```svelte
<script lang="ts">
  import { NativeSelect } from "@zealakit/omniselect-svelte/native";

  let fruit = $state("apple");
</script>

<NativeSelect.Root bind:value={fruit} name="fruit">
  <NativeSelect.Label>Fruit</NativeSelect.Label>
  <NativeSelect.Control>
    <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
    <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
  </NativeSelect.Control>
  <NativeSelect.Indicator>▾</NativeSelect.Indicator>
</NativeSelect.Root>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (`bind:value`) | `T \| null` (`T[]` with `multiple`) | — | ຄ່າທີ່ຖືກຄວບຄຸມ. |
| `defaultValue` | same | `null` (`[]`) | ຄ່າເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onValueChange` | `(value) => void` | — | ເອີ້ນໃຊ້ທຸກຄັ້ງທີ່ຜູ້ໃຊ້ປ່ຽນຄ່າ ແລະ ເມື່ອ reset form. |
| `multiple` | `boolean` | `false` | ເລືອກເປັນ array ແທນຄ່າດຽວ. |
| `itemToKey` | `(value: T) => string` | `String` | ແປງຄ່າໄປເປັນ `<option value>` ແລະ ຄ່າ form ທີ່ສົ່ງອອກ. |
| `name`, `form`, `required`, `disabled`, `autocomplete` | native | — | ສົ່ງຕໍ່ໄປຍັງ `<select>`. |
| `invalid` | `boolean` | `false` | ໝາຍວ່າຟິວບໍ່ຖືກຕ້ອງຈາກພາຍນອກ ເຊັ່ນ error ຈາກ form library: ຕັ້ງຄ່າ `data-invalid` ແລະ `aria-invalid`. ຈະບໍ່ຖືກລຶບອອກເມື່ອຄ່າປ່ຽນ. |
| `children` | `Snippet` | — | ສ່ວນປະກອບຕ່າງໆ. Root ບໍ່ render element ໃດໆ. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | none | ເກັບຄ່າ, props ຂອງ form ແລະ ຊຸດຕົວເລືອກ. |
| `Label` | `label` | ເຊື່ອມໂຍງກັບ control. |
| `Control` | `select` | element ດຽວທີ່ຮັບ focus ໄດ້. props ອື່ນໆຈະຖືກສົ່ງຕໍ່. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`; ການປິດໃຊ້ງານກຸ່ມຈະປິດໃຊ້ງານ option ພາຍໃນນຳ. |
| `Indicator` | `span` | ຊ່ອງຕົກແຕ່ງ, ມີ `aria-hidden`. |

### Placeholder

Render option ທີ່ມີຄ່າເປັນ `null` ສຳລັບສະຖານະວ່າງ. key ຂອງມັນແມ່ນ `""`, ແລະ control ຈະໄດ້ຮັບ `data-placeholder` ໃນຂະນະທີ່ມັນຖືກເລືອກ.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | ສະຖານະປິດໃຊ້ງານ. |
| `data-required` | Control, Label | ຟິວທີ່ຈຳເປັນຕ້ອງປ້ອນ. |
| `data-invalid` | Control | ຕັ້ງຄ່າຫຼັງຈາກເຫດການ `invalid` ຂອງ browser, ລຶບອອກເມື່ອມີການປ່ຽນແປງ. |
| `data-placeholder` | Control | ຄ່າດ່ຽວວ່າງຢູ່. |

## Select

Select ແບບກຳນົດເອງພ້ອມ popover ລອຍ, ສ້າງຂຶ້ນເທິງ Overlay. ມັນໃຊ້ຮູບແບບ WAI-ARIA select-only combobox: focus ຈະຢູ່ທີ່ trigger ແລະ ລາຍການທີ່ຖືກ highlight ຈະຖືກປະກາດຜ່ານ `aria-activedescendant`. ນຳເຂົ້າຈາກ entry `/select`.

### Quick start

```svelte
<script lang="ts">
  import { Select } from "@zealakit/omniselect-svelte/select";

  let fruit = $state<string | null>("apple");
</script>

<Select.Root bind:value={fruit}>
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
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (`bind:value`) | `T \| null` | — | ຄ່າທີ່ເລືອກ. ຖືກຄວບຄຸມເມື່ອກຳນົດຄ່າ. |
| `defaultValue` | `T \| null` | `null` | ຄ່າເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onValueChange` | `(value: T \| null) => void` | — | ເອີ້ນໃຊ້ເມື່ອຄ່າປ່ຽນ. |
| `open` (`bind:open`) | `boolean` | — | ສະຖານະການເປີດທີ່ຖືກຄວບຄຸມ. |
| `defaultOpen` | `boolean` | `false` | ສະຖານະການເປີດເລີ່ມຕົ້ນ. |
| `onOpenChange` | `(open, reason) => void` | — | ເອີ້ນໃຊ້ພ້ອມສະຖານະໃໝ່ ແລະ ເຫດຜົນ: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty`, ຫຼື `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | ແປງຄ່າເປັນ string key ທີ່ຄົງທີ່. ຄ່າເລີ່ມຕົ້ນແມ່ນ `String`. |
| `itemToString` | `(value: T) => string` | `String` | ປ້າຍຊື່ສຳລັບຄ່າທີ່ເລືອກເມື່ອ item ຍັງບໍ່ທັນໄດ້ mount. |
| `disabled`, `required` | `boolean` | `false` | ບລັອກການເປີດ ແລະ ການເລືອກ. |
| `invalid` | `boolean` | `false` | ໝາຍວ່າຟິວບໍ່ຖືກຕ້ອງຈາກພາຍນອກ ເຊັ່ນ error ຈາກ form library: ຕັ້ງຄ່າ `data-invalid` ແລະ `aria-invalid`. ຈະບໍ່ຖືກລຶບອອກເມື່ອຄ່າປ່ຽນ. |
| `closeOnSelect` | `boolean` | `true` | ປິດຫຼັງຈາກເລືອກ. |
| `allowsEmptyCollection` | `boolean` | `true` | ເມື່ອເປັນ `false`, popover ຈະບໍ່ເປີດຫາກບໍ່ມີຫຍັງສະແດງ. |
| `loop` | `boolean` | `false` | ວົນການນຳທາງດ້ວຍແປ້ນພິມເມື່ອຮອດຂອບ. |
| `placement` | `Placement` | `"bottom-start"` | ຕຳແໜ່ງ popover ທີ່ຕ້ອງການ. |
| `offset` | `number` | `4` | ໄລຍະຫ່າງລະຫວ່າງຈຸດຍຶດ ແລະ popover, ໜ່ວຍເປັນ pixel. |
| `matchWidth` | `boolean` | `true` | ຕັ້ງຄ່າ `--omniselect-anchor-width` ເທິງ popover. |
| `portal` | `boolean \| Element` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ຖ້າສົ່ງ element ຈະ portal ໄປທີ່ນັ້ນ, `false` ຈະ render ຢູ່ກັບທີ່. |
| `children` | `Snippet` | — | ສ່ວນປະກອບຕ່າງໆ. Root ບໍ່ render element ໃດໆ. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | none | ສະຖານະ, id ແລະ ຊຸດຕົວເລືອກ. |
| `Label` | `span` | ຊື່ເພື່ອການເຂົ້າເຖິງ, ຖືກອ້າງອີງໂດຍ trigger. |
| `Control` | `div` | ຈັດກຸ່ມ trigger ແລະ clear; popover ຈະຍຶດຕິດກັບສ່ວນນີ້. |
| `Trigger` | `button` | `role="combobox"`; ເປີດ/ປິດ popover ແລະ ຈັດການແປ້ນພິມ. |
| `Value` | `span` | ປ້າຍຊື່ທີ່ເລືອກ ຫຼື placeholder. |
| `Clear` | `button` | ລ້າງການເລືອກ. ວາງໄວ້ຂ້າງ trigger. |
| `Indicator` | `span` | ໄອຄອນຕົກແຕ່ງ, ມີ `aria-hidden`. |
| `Popover` | `div` | ພື້ນຜິວລອຍທີ່ມີ flip ແລະ shift, ປິດດ້ວຍ Escape ແລະ ການກົດດ້ານນອກ. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"` ທີ່ຕັ້ງຊື່ໂດຍ label ຂອງມັນ; `disabled` ຈະສົ່ງຕໍ່ລົງໄປ. |
| `Item` | `div` | `role="option"`; ຮັບ `value`, `disabled`, `textValue`. |
| `ItemIndicator` | `span` | Render ສະເພາະເມື່ອ item ຂອງມັນຖືກເລືອກ. |
| `Empty` | `div` | Render ເມື່ອບໍ່ມີຫຍັງໃຫ້ສະແດງ. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | ຮັກສາ popover ໄວ້ໃນ DOM (ເຊື່ອງໄວ້) ໃນຂະນະທີ່ປິດ. |
| `Value` `placeholder` | `string` | — | ສະແດງເມື່ອຍັງບໍ່ໄດ້ເລືອກຫຍັງ. |
| `Clear` `label` | `string` | `"Clear selection"` | ຊື່ເພື່ອການເຂົ້າເຖິງຂອງປຸ່ມ Clear. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | ຄ່າຂອງ option; trigger ຈະສະແດງຂໍ້ຄວາມຂອງມັນ. ຂໍ້ຄວາມທີ່ໃຊ້ສຳລັບ Value ແລະ type-ahead. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | ເປີດທີ່ item ທີ່ເລືອກ, ອັນທຳອິດ ຫຼື ອັນສຸດທ້າຍ | ເລື່ອນ highlight |
| Home / End | ເປີດທີ່ item ທຳອິດ / ສຸດທ້າຍ | ຍ້າຍໄປທີ່ item ທຳອິດ / ສຸດທ້າຍ |
| PageDown / PageUp | — | ເລື່ອນເທື່ອລະສິບ item |
| Enter / Space | ເປີດ | ເລືອກ item ທີ່ກຳລັງ highlight |
| Alt+ArrowUp | — | ເລືອກ item ທີ່ກຳລັງ highlight ແລະ ປິດ |
| Tab | — | ເລືອກ item ທີ່ກຳລັງ highlight, ປິດ ແລະ ຍ້າຍ focus ຕໍ່ໄປ |
| Escape | — | ປິດ ແລະ ສົ່ງ focus ກັບໄປທີ່ trigger |
| ຕົວອັກສອນທີ່ພິມໄດ້ | ເລືອກ item ທີ່ກົງກັນ | Highlight item ທີ່ກົງກັນ |
| Backspace / Delete | ລ້າງຄ່າ ເມື່ອມີ `Clear` mount ຢູ່ | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` ຫຼື `closed`. |
| `data-placeholder` | Trigger, Value | ຍັງບໍ່ໄດ້ເລືອກຫຍັງ. |
| `data-highlighted` | Item | Highlight ຈາກແປ້ນພິມ ຫຼື ຕົວຊີ້. |
| `data-selected`, `data-state` | Item | ຖືກເລືອກ (`checked`) ຫຼື ບໍ່. |
| `data-disabled` | ສ່ວນຕ່າງໆຂອງ Root, Item, Group | ສະຖານະປິດໃຊ້ງານ. |
| `data-side`, `data-align` | Popover | ຕຳແໜ່ງທີ່ຄຳນວນແລ້ວ. |
| `--omniselect-anchor-width` | Popover | ຄວາມກວ້າງຂອງ control, ສຳລັບ `matchWidth`. |
| `--omniselect-available-height` | Popover | ພື້ນທີ່ທີ່ເຫຼືອຢູ່ດ້ານຂອງ popover. |

### Combobox

ເພີ່ມ `Select.Input` ເພື່ອປ່ຽນ Select ເປັນ combobox ທີ່ຄົ້ນຫາໄດ້ (ຮູບແບບ editable combobox ພ້ອມ list autocomplete ຂອງ WAI-ARIA). input ຈະໃຊ້ `role="combobox"` ແລະ ຮັກສາ focus ໄວ້; trigger ຈະກາຍເປັນປຸ່ມທຳມະດາທີ່ມີຊື່ຈາກ `triggerLabel`. ລາຍການຕ່າງໆຈະຖືກກັ່ນຕອງເມື່ອຜູ້ໃຊ້ພິມ.

```svelte
<Select.Root bind:value={fruit} bind:inputValue={query}>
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
| `onInputChange` | `(text, reason) => void` | — | ເຫດຜົນ: `input`, `select`, `clear`, `close`, ຫຼື `reset`. |
| `filter` | `FilterFn \| false` | contains | ຟັງຊັນກຳນົດເອງ `(item, query) => boolean`, ຫຼື `false` ເພື່ອກັ່ນຕອງພາຍນອກ (ຄົ້ນຫາແບບ async). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | ເປີດເມື່ອ input ໄດ້ຮັບ focus ຫຼື ໃນຂະນະທີ່ພິມ. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | ສິ່ງທີ່ input ສະແດງຫຼັງຈາກເລືອກ. |
| `restoreOnBlur` | `boolean` | `true` | ໃສ່ປ້າຍຊື່ທີ່ເລືອກກັບຄືນເມື່ອ input ເສຍ focus. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Highlight ຜົນລັບທຳອິດຂະນະພິມ; ເລືອກຕົວທີ່ highlight ເມື່ອກົດ Tab. |
| `triggerLabel` | `string` | `"Show options"` | ຊື່ເພື່ອການເຂົ້າເຖິງຂອງ trigger ໃນໂໝດ combobox. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ການພິມ | ແກ້ໄຂຂໍ້ຄວາມ ແລະ ເປີດລາຍການ | ກັ່ນຕອງລາຍການ |
| ArrowDown / ArrowUp | ເປີດທີ່ item ທຳອິດ / ສຸດທ້າຍ | ເລື່ອນ highlight |
| Alt+ArrowDown | ເປີດໂດຍບໍ່ມີ highlight | — |
| Enter | ປ່ອຍໃຫ້ form ຈັດການ | ເລືອກ item ທີ່ກຳລັງ highlight |
| Escape | ລ້າງຂໍ້ຄວາມ | ປິດ ແລະ ກູ້ຄືນປ້າຍຊື່ທີ່ເລືອກ |
| Tab | — | ປິດ; ເລືອກສະເພາະເມື່ອມີ `autoSelectOnTab` |
| Space | ພິມຍະຫວ່າງ | ພິມຍະຫວ່າງ |

ການກັ່ນຕອງບໍ່ຈຳແນກເຄື່ອງໝາຍວັນນະຍຸດ ແລະ ຕົວພິມໃຫຍ່-ນ້ອຍ. ລາຍການທີ່ຖືກກັ່ນຕອງອອກຍັງຄົງລົງທະບຽນໄວ້ແຕ່ບໍ່ render ຫຍັງ, ແລະ ກຸ່ມທີ່ບໍ່ມີລາຍການກົງກັນຈະເຊື່ອງຕົວເອງ. ໃນລະຫວ່າງການປະສົມຄຳ IME, ປຸ່ມກົດ ແລະ ການກັ່ນຕອງຈະລໍຖ້າຈົນກວ່າການປະສົມຄຳຈະສິ້ນສຸດ. Server ຈະ render markup ແບບ select-only, ແລະ effect ທຳອິດໃນ client ຈະປ່ຽນໄປເປັນຄວາມໝາຍຂອງ combobox.

### Popover search

ວາງ `Select.Input` ໄວ້ພາຍໃນ `Select.Popover`, ດ້ານເທິງຂອງລາຍການ, ເພື່ອໃຫ້ມີຊ່ອງຄົ້ນຫາຝັງຢູ່ໃນ dropdown. trigger ຍັງຄົງເປັນຕົວຄວບຄຸມ select ທຳມະດາ (placeholder, ຄ່າ, ຫຼື chip). ການເປີດ popover ຈະ focus ໄປທີ່ input, ປຸ່ມລູກສອນ ແລະ Enter ໃຊ້ງານໄດ້ຂະນະພິມ, ຊ່ອງຄົ້ນຫາເລີ່ມຕົ້ນວ່າງເປົ່າ ແລະ ຖືກລ້າງທຸກຄັ້ງທີ່ປິດ, ແລະ ການເລືອກຈະບໍ່ເຮັດໃຫ້ມັນເລື່ອນ. input ເປັນເຈົ້າຂອງ `role="combobox"` ໃນຂະນະທີ່ trigger ຮັກສາປ້າຍຊື່ ແລະ ຄ່າຂອງມັນໄວ້, Backspace ໃນຊ່ອງຄົ້ນຫາຈະບໍ່ລຶບ chip, ແລະ focus ຈະກັບຄືນໄປທີ່ trigger ເມື່ອປິດ. ໃນ combobox ແບບ inline, ການກົດບ່ອນໃດກໍໄດ້ເທິງ control (ທີ່ບໍ່ແມ່ນປຸ່ມ ຫຼື input) ຈະ focus ໄປທີ່ input ແລະ ເປີດລາຍການ. ຕົກແຕ່ງ control ເປັນ container ມົນອັນດຽວ, ໃຊ້ `--omniselect-anchor-width` ສຳລັບຄວາມກວ້າງຂອງ popover, ແລະ ເຮັດໃຫ້ຊ່ອງຄົ້ນຫາເປັນ `position: sticky`; ຕົວຢ່າງຈະສະແດງໃຫ້ເຫັນທັງໝົດນີ້.

```svelte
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

ຕັ້ງຄ່າ `multiple` ເພື່ອເລືອກ array ຂອງຄ່າ. ລາຍການຈະເປີດຄ້າງໄວ້ຫຼັງຈາກເລືອກ, `Value` ຈະເຊື່ອມຕໍ່ປ້າຍຊື່ຕ່າງໆເຂົ້າກັນ, ແລະ `Value` ຍັງເປີດເຜີຍລາຍການທີ່ເລືອກເພື່ອໃຫ້ທ່ານສາມາດ render chip ໄດ້. ຮູບແບບນີ້ແມ່ນ multiselectable listbox ຂອງ APG: `aria-multiselectable` ເທິງ list ແລະ `aria-selected` ເທິງແຕ່ລະ item.

```svelte
<Select.Root bind:value={fruits} multiple name="fruits">
  <Select.Control>
    <Select.Trigger>
      <Select.Value placeholder="Pick fruit">
        {#snippet children({ items, remove })}
          {#each items as item (item.key)}
            <span onclick={() => remove(item.value)}>{item.label} ×</span>
          {/each}
        {/snippet}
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
| `multiple` | `boolean` | `false` | ເລືອກ array ຂອງຄ່າ; `closeOnSelect` ມີຄ່າເລີ່ມຕົ້ນເປັນ `false`. |
| `maxSelected` | `number` | — | ປິດໃຊ້ງານ item ທີ່ເຫຼືອເມື່ອເລືອກຄົບຈຳນວນນີ້ແລ້ວ. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | ການປະກາດ live-region ແບບສຸພາບເມື່ອເພີ່ມ ແລະ ລຶບ; ຂຽນທັບຂໍ້ຄວາມສຳລັບ i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | ເປີດ | ສະຫຼັບການເລືອກ item ທີ່ກຳລັງ highlight ແລະ ເປີດຄ້າງໄວ້ |
| Shift+ArrowDown / Shift+ArrowUp | — | ເລື່ອນ ແລະ ເພີ່ມ item ເຂົ້າໃນການເລືອກ |
| Ctrl+A / Cmd+A | — | ເລືອກທຸກ item ທີ່ສະແດງຢູ່ (ເມື່ອບໍ່ມີ `maxSelected`) |
| Backspace | ລຶບຄ່າສຸດທ້າຍເມື່ອ input ວ່າງ (combobox) | ລຶບຄ່າສຸດທ້າຍເມື່ອ input ວ່າງ (combobox) |

### Forms

ການຕັ້ງຄ່າ `name` (ຫຼື `required`) ຈະເພີ່ມ `<select>` ດັ້ງເດີມທີ່ເຊື່ອງໄວ້ທາງສາຍຕາພາຍໃນ Root, ດັ່ງນັ້ນຄ່າຈຶ່ງມີສ່ວນຮ່ວມໃນການສົ່ງ `<form>`, `FormData`, constraint validation ແລະ ການ reset form ຄືກັນກັບ `NativeSelect`. ຫຼາຍຄ່າຈະຖືກສົ່ງເປັນລາຍການທີ່ຊ້ຳກັນ.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | ຊື່ຟິວ ແລະ id ຂອງ `<form>` ທີ່ເປັນເຈົ້າຂອງ. |
| `required` | `boolean` | `false` | ບລັອກການສົ່ງ form ເມື່ອຍັງບໍ່ໄດ້ເລືອກຫຍັງ; trigger ຈະໄດ້ຮັບ `data-invalid` ແລະ focus. |
| `value` in FormData | keys | — | ແຕ່ລະຄ່າຈະຖືກສົ່ງເປັນ string ຈາກ `itemToKey`. |

ເມື່ອໃຊ້ `Select.Input`, ການເລືອກຈະລ້າງ input ແລະ ເປີດລາຍການຄ້າງໄວ້ໂດຍຄ່າເລີ່ມຕົ້ນ (`selectionBehavior="clear-input"`). ການ reset form ຈະກູ້ຄືນ `defaultValue` (ຖ້າຄວບຄຸມຢູ່: ມັນຈະເອີ້ນ `onValueChange` ດ້ວຍຄ່ານັ້ນ). Autofill ຜ່ານຟິວທີ່ເຊື່ອງໄວ້ຈະແປງ key ກັບໄປເປັນຄ່າ ແລະ ຂ້າມ key ທີ່ບໍ່ຮູ້ຈັກ.

### Async loading

`Select.LoadMore` ແມ່ນ sentinel ສຳລັບຂໍ້ມູນທີ່ແບ່ງໜ້າ. ວາງມັນໄວ້ສຸດທ້າຍພາຍໃນ `Select.List`; ມັນຈະເອີ້ນ `onLoadMore` ເມື່ອເລື່ອນເຂົ້າມາໃນມຸມມອງ (ຫຼື ເມື່ອແປ້ນພິມໄປຮອດ item ສຸດທ້າຍ) ໃນຂະນະທີ່ລາຍການເປີດຢູ່, `hasMore` ເປັນ `true`, ແລະ `isLoading` ເປັນ `false`. Library ບໍ່ເຄີຍດຶງຂໍ້ມູນເອງ: ທ່ານເປັນຜູ້ຈັດການ request, ສະຖານະໜ້າ ແລະ ການ debounce ເອງ.

```svelte
<Select.List>
  {#each items as item (item.id)}
    <Select.Item value={item.id}>{item.name}</Select.Item>
  {/each}
  <Select.LoadMore isLoading={isFetching} hasMore={hasNextPage} onLoadMore={fetchNextPage}>
    Loading…
  </Select.LoadMore>
</Select.List>
```

### LoadMore props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isLoading` | `boolean` | **required** | ກຳລັງດຶງຂໍ້ມູນໜ້າໜຶ່ງຢູ່. |
| `hasMore` | `boolean` | **required** | ຍັງມີໜ້າຕໍ່ໄປ. |
| `onLoadMore` | `() => void` | **required** | ດຶງຂໍ້ມູນໜ້າຕໍ່ໄປ. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | ໄລຍະໂຫຼດລ່ວງໜ້າອ້ອມຮອບ scroll container. |
| `...div props` | — | — | ສົ່ງຕໍ່ໄປຍັງ sentinel, ເຊິ່ງມີ `aria-hidden`. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | ກຳລັງໂຫຼດໜ້າໜຶ່ງຢູ່. |
| `data-has-more` | LoadMore | ຍັງມີໜ້າຕໍ່ໄປ. |
| `aria-busy` | List | ກຳລັງໂຫຼດໜ້າໜຶ່ງຢູ່. |

Request ທີ່ຊ້ຳກັນຈະຖືກບລັອກໃນຂະນະທີ່ `isLoading` ເປັນ `true`. ເມື່ອໜ້າໜຶ່ງໂຫຼດສຳເລັດແລ້ວ sentinel ຍັງຄົງເບິ່ງເຫັນຢູ່ (ໜ້າສັ້ນ), ໜ້າຕໍ່ໄປຈະໂຫຼດໂດຍບໍ່ຕ້ອງເລື່ອນອີກ. ລາຍການຕ່າງໆຈະຖືກເພີ່ມເຂົ້າໂດຍບໍ່ຍ້າຍ highlight, ຕຳແໜ່ງ scroll ຫຼື focus. List ຈະໄດ້ຮັບ `aria-busy` ຂະນະກຳລັງໂຫຼດ, `Empty` ຈະລໍຖ້າຈົນກວ່າການໂຫຼດຈະສິ້ນສຸດ, ແລະ live region ຈະປະກາດຄວາມຄືບໜ້າ (ຂຽນທັບດ້ວຍ `messages.loading` ແລະ `messages.loaded`). ສຳລັບການຄົ້ນຫາແບບ async, ໃຫ້ໃຊ້ `filter={false}` ຮ່ວມກັບ `onInputChange` ແລະ `LoadMore`; ຄ່າທີ່ເລືອກຈະຮັກສາປ້າຍຊື່ຂອງມັນໄວ້ຜ່ານ `itemToString`.

### Notes

- ລາຍການຕ່າງໆຈະລົງທະບຽນໃນຂະນະທີ່ popover ຖືກ mount. ກ່ອນທີ່ຈະເປີດ, ຄ່າທີ່ເລືອກຈະບໍ່ມີປ້າຍຊື່: ສົ່ງ `itemToString`, ຫຼື ຕັ້ງ `forceMount` ເທິງ `Popover` ເພື່ອຮັກສາໃຫ້ລາຍການລົງທະບຽນໄວ້ (ວິທີນີ້ຍັງຊ່ວຍໃຫ້ type-ahead ເຮັດວຽກໄດ້ເມື່ອປິດຢູ່).
- `Popover` ຈະຍັງຄົງ mount ຢູ່ກັບ `data-state="closed"` ຈົນກວ່າແອນິເມຊັນ CSS ຕອນປິດຈະສິ້ນສຸດ, ດັ່ງນັ້ນໃຫ້ສ້າງແອນິເມຊັນດ້ວຍ CSS ທຳມະດາ.
- Escape ແລະ ການກົດດ້ານນອກຈະຜ່ານ layer stack ທີ່ໃຊ້ຮ່ວມກັນຂອງ Overlay. Select ທີ່ຢູ່ພາຍໃນ `Dialog` ຂອງ Overlay ຈະປິດກ່ອນເມື່ອກົດ Escape. ພາຍໃນ modal Dialog, ໃຫ້ຕັ້ງ `portal={false}` (ຫຼື portal ເຂົ້າໄປໃນເນື້ອຫາຂອງ dialog), ເພາະວ່າ modal ຈະໝາຍໃຫ້ element ລູກອື່ນໆຂອງ body ເປັນ inert.
- `Clear` ແລະ `Indicator` ຕ້ອງບໍ່ຢູ່ພາຍໃນ `Trigger`, ແລະ `Item`, `Group` ແລະ `Empty` ຕ້ອງຢູ່ພາຍໃນ `List`; development build ຈະແຈ້ງເຕືອນຫາກບໍ່ປະຕິບັດຕາມ.

## Status

`NativeSelect`, `Select` (ເລືອກດ່ຽວ, ເລືອກຫຼາຍອັນ, form), ການຄົ້ນຫາ combobox ແລະ ການໂຫຼດແບບ async (`Select.LoadMore`) ພ້ອມໃຊ້ງານແລ້ວ. ແພັກເກັດຍັງ export ປະເພດຂອງ Overlay ດ້ານລຸ່ມນຳ.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-svelte` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — ກົດລະບຽບການຕິດຕັ້ງ ແລະ ການນຳເຂົ້າສຳລັບ Svelte.

## License

MIT © Zealakit
