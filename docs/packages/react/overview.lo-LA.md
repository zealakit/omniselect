# @zealakit/omniselect-react

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Select ແລະ Combobox ແບບ headless ສຳລັບ React. ທ່ານເປັນຜູ້ຄວບຄຸມຮູບແບບການສະແດງຜົນເອງ.

ປັບແຕ່ງ style ແຕ່ລະສ່ວນດ້ວຍ CSS ຂອງທ່ານເອງ ແລະ ແອັດທຣິບິວສະຖານະ `data-*`. Omniselect ບໍ່ມີ CSS, icon ຫຼື animation ມາໃຫ້.

> **Note**
> Omniselect ແມ່ນຊຸດ primitive headless ທີ່ເນັ້ນໃສ່ Select ແລະ Combobox, ສ້າງເທິງ Zealakit Overlay. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບແບບໄດ້ຢ່າງເຕັມທີ່. Virtualization, ຕົວເລືອກທີ່ຜູ້ໃຊ້ສ້າງເອງໄດ້ ແລະ ອົງປະກອບ tag ໃນຕົວຍັງບໍ່ທັນໄດ້ພັດທະນາ.
>
> Omniselect ບໍ່ແມ່ນຕົວແທນໃຫ້ແກ່ UI library ຫຼື design system ທີ່ສົມບູນ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ primitive ການເລືອກທີ່ເຂົ້າເຖິງໄດ້ໂດຍບໍ່ຕ້ອງນຳເອົາຊຸດ UI ຂະໜາດໃຫຍ່ເຂົ້າມາ, ຫຼື ເມື່ອ select ໃນ library ປັດຈຸບັນປັບ style ຍາກ.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-react @zealakit/ui-engine
```

Peer dependencies: `@zealakit/omniselect` ແລະ `@zealakit/ui-engine` (ພ້ອມກັບ peer ຂອງ framework ຖ້າມີ). ຮອງຮັບ ESM ເທົ່ານັ້ນ.

## NativeSelect

`<select>` ທີ່ມີຄວາມໝາຍຊັດເຈນພ້ອມ label ທີ່ເຊື່ອມໂຍງ, ຄ່າແບບ object ແລະ ພຶດຕິກຳ form ດັ້ງເດີມ. Import ຈາກຈຸດເຂົ້າ `/native` ເພື່ອບໍ່ໃຫ້ Overlay ຖືກລວມເຂົ້າໃນ bundle ຂອງທ່ານ.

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
| `value` | `T \| null` (`T[]` with `multiple`) | — | ຄ່າທີ່ຖືກຄວບຄຸມ. |
| `defaultValue` | same | `null` (`[]`) | ຄ່າເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onValueChange` | `(value) => void` | — | ຖືກເອີ້ນທຸກຄັ້ງທີ່ຜູ້ໃຊ້ປ່ຽນແປງ ແລະ ເມື່ອ reset form. |
| `multiple` | `boolean` | `false` | ເລືອກເປັນ array ແທນທີ່ຈະເປັນຄ່າດຽວ. |
| `itemToKey` | `(value: T) => string` | `String` | ແປງຄ່າໄປເປັນ `<option value>` ແລະ ຄ່າ form ທີ່ສົ່ງໄປ. |
| `name`, `form`, `required`, `disabled`, `autoComplete` | native | — | ສົ່ງຕໍ່ໄປຍັງ `<select>`. |
| `invalid` | `boolean` | `false` | ໝາຍວ່າຟີວບໍ່ຖືກຕ້ອງຈາກພາຍນອກ, ເຊັ່ນ error ຈາກ library ຈັດການ form: ຕັ້ງຄ່າ `data-invalid` ແລະ `aria-invalid`. ບໍ່ຖືກລ້າງເມື່ອມີການປ່ຽນແປງ. |
| `children` | `ReactNode` | — | ສ່ວນປະກອບຕ່າງໆ. Root ບໍ່ render ອົງປະກອບໃດໆ. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | ບໍ່ມີ | ເກັບຄ່າ, props ຂອງ form ແລະ ຊຸດຕົວເລືອກ. |
| `Label` | `label` | ເຊື່ອມໂຍງກັບ control. |
| `Control` | `select` | ອົງປະກອບດຽວທີ່ຮັບ focus. Props ອື່ນໆຈະຖືກສົ່ງຕໍ່. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`; ການປິດໃຊ້ງານກຸ່ມຈະປິດໃຊ້ງານຕົວເລືອກພາຍໃນນຳ. |
| `Indicator` | `span` | ຊ່ອງຕົກແຕ່ງ, `aria-hidden`. |

### Placeholder

Render option ທີ່ມີຄ່າເປັນ `null` ສຳລັບສະຖານະວ່າງ. Key ຂອງມັນແມ່ນ `""`, ແລະ control ຈະໄດ້ຮັບ `data-placeholder` ໃນຂະນະທີ່ມັນຖືກເລືອກ.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | ສະຖານະຖືກປິດໃຊ້ງານ. |
| `data-required` | Control, Label | ຟີວທີ່ຈຳເປັນຕ້ອງປ້ອນ. |
| `data-invalid` | Control | ຕັ້ງຄ່າຫຼັງຈາກເຫດການ `invalid` ຂອງ browser, ລ້າງອອກເມື່ອປ່ຽນຄ່າ. |
| `data-placeholder` | Control | ຄ່າດ່ຽວວ່າງຢູ່. |

## Select

Select ແບບກຳນົດເອງພ້ອມ popover ລອຍ, ສ້າງເທິງ Overlay. ໃຊ້ຮູບແບບ WAI-ARIA select-only combobox: focus ຍັງຄົງຢູ່ທີ່ trigger ແລະ ລາຍການທີ່ຖືກ highlight ຈະຖືກປະກາດຜ່ານ `aria-activedescendant`. Import ຈາກຈຸດເຂົ້າ `/select`.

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
| `value` | `T \| null` | — | ຄ່າທີ່ເລືອກ. ຖືກຄວບຄຸມເມື່ອມີການກຳນົດຄ່າ. |
| `defaultValue` | `T \| null` | `null` | ຄ່າເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onValueChange` | `(value: T \| null) => void` | — | ຖືກເອີ້ນເມື່ອຄ່າປ່ຽນແປງ. |
| `open` | `boolean` | — | ສະຖານະເປີດທີ່ຖືກຄວບຄຸມ. |
| `defaultOpen` | `boolean` | `false` | ສະຖານະເປີດເລີ່ມຕົ້ນ. |
| `onOpenChange` | `(open, reason) => void` | — | ຖືກເອີ້ນພ້ອມສະຖານະໃໝ່ ແລະ ເຫດຜົນ: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty`, ຫຼື `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | ແປງຄ່າໄປເປັນ string key ທີ່ໝັ້ນຄົງ. ຄ່າເລີ່ມຕົ້ນ `String`. |
| `itemToString` | `(value: T) => string` | `String` | ປ້າຍຊື່ສຳລັບຄ່າທີ່ເລືອກເມື່ອລາຍການຍັງບໍ່ໄດ້ mount. |
| `disabled`, `required` | `boolean` | `false` | ບລັອກການເປີດ ແລະ ການເລືອກ. |
| `invalid` | `boolean` | `false` | ໝາຍວ່າຟີວບໍ່ຖືກຕ້ອງຈາກພາຍນອກ, ເຊັ່ນ error ຈາກ library ຈັດການ form: ຕັ້ງຄ່າ `data-invalid` ແລະ `aria-invalid`. ບໍ່ຖືກລ້າງເມື່ອມີການປ່ຽນແປງ. |
| `closeOnSelect` | `boolean` | `true` | ປິດຫຼັງຈາກເລືອກແລ້ວ. |
| `allowsEmptyCollection` | `boolean` | `true` | ເມື່ອເປັນ `false`, popover ຈະບໍ່ເປີດຖ້າບໍ່ມີຫຍັງສະແດງ. |
| `loop` | `boolean` | `false` | ວົນການນຳທາງດ້ວຍແປ້ນພິມເມື່ອຮອດຂອບ. |
| `placement` | `Placement` | `"bottom-start"` | ຕຳແໜ່ງ popover ທີ່ຕ້ອງການ. |
| `offset` | `number` | `4` | ໄລຍະຫ່າງລະຫວ່າງຈຸດຍຶດ ແລະ popover, ເປັນພິກເຊວ. |
| `matchWidth` | `boolean` | `true` | ຕັ້ງຄ່າ `--omniselect-anchor-width` ເທິງ popover. |
| `portal` | `boolean \| Element` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ຖ້າສົ່ງ element ຈະ portal ໄປທີ່ນັ້ນ, `false` ຈະ render ຢູ່ກັບທີ່. |
| `children` | `ReactNode` | — | ສ່ວນປະກອບຕ່າງໆ. Root ບໍ່ render ອົງປະກອບໃດໆ. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | ບໍ່ມີ | ສະຖານະ, id ແລະ ຊຸດຕົວເລືອກ. |
| `Label` | `span` | ຊື່ທີ່ເຂົ້າເຖິງໄດ້, ອ້າງອີງໂດຍ trigger. |
| `Control` | `div` | ຈັດກຸ່ມ trigger ແລະ clear; popover ຈະຍຶດຕິດກັບສ່ວນນີ້. |
| `Trigger` | `button` | `role="combobox"`; ເປີດ/ປິດ popover ແລະ ຈັດການແປ້ນພິມ. |
| `Value` | `span` | ປ້າຍຊື່ທີ່ເລືອກ ຫຼື placeholder. |
| `Clear` | `button` | ລ້າງການເລືອກ. ວາງໄວ້ຂ້າງ trigger. |
| `Indicator` | `span` | ໄອຄອນຕົກແຕ່ງ, `aria-hidden`. |
| `Popover` | `div` | ພື້ນຜິວລອຍທີ່ມີ flip ແລະ shift, ປິດດ້ວຍ Escape ແລະ ການຄລິກຂ້າງນອກ. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"` ທີ່ກຳນົດຊື່ໂດຍ label ຂອງມັນ; `disabled` ຈະສົ່ງຜົນຕໍ່ລົງໄປຫາລາຍການ. |
| `Item` | `div` | `role="option"`; ຮັບ `value`, `disabled`, `textValue`. |
| `ItemIndicator` | `span` | Render ສະເພາະໃນຂະນະທີ່ລາຍການຂອງມັນຖືກເລືອກ. |
| `Empty` | `div` | Render ໃນຂະນະທີ່ບໍ່ມີຫຍັງສະແດງ. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | ຮັກສາ popover ໄວ້ໃນ DOM (ເຊື່ອງໄວ້) ໃນຂະນະທີ່ປິດ. |
| `Value` `placeholder` | `string` | — | ສະແດງເມື່ອຍັງບໍ່ໄດ້ເລືອກຫຍັງ. |
| `Clear` `label` | `string` | `"Clear selection"` | ຊື່ທີ່ເຂົ້າເຖິງໄດ້ຂອງປຸ່ມ Clear. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | ຄ່າຂອງຕົວເລືອກ; trigger ຈະສະແດງຂໍ້ຄວາມຂອງມັນ. ຂໍ້ຄວາມທີ່ໃຊ້ສຳລັບ Value ແລະ type-ahead. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | ເປີດຢູ່ລາຍການທີ່ເລືອກ, ລາຍການທຳອິດ ຫຼື ລາຍການສຸດທ້າຍ | ເລື່ອນ highlight |
| Home / End | ເປີດຢູ່ລາຍການທຳອິດ / ສຸດທ້າຍ | ໄປຫາລາຍການທຳອິດ / ສຸດທ້າຍ |
| PageDown / PageUp | — | ເລື່ອນເທື່ອລະສິບລາຍການ |
| Enter / Space | ເປີດ | ເລືອກລາຍການທີ່ highlight ຢູ່ |
| Alt+ArrowUp | — | ເລືອກລາຍການທີ່ highlight ຢູ່ແລ້ວປິດ |
| Tab | — | ເລືອກລາຍການທີ່ highlight ຢູ່, ປິດ ແລະ ຍ້າຍ focus ຕໍ່ໄປ |
| Escape | — | ປິດ ແລະ ສົ່ງ focus ກັບຄືນໄປຫາ trigger |
| ຕົວອັກສອນທີ່ພິມໄດ້ | ເລືອກລາຍການທີ່ກົງກັນ | Highlight ລາຍການທີ່ກົງກັນ |
| Backspace / Delete | ລ້າງຄ່າ, ເມື່ອມີ `Clear` mount ຢູ່ | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` ຫຼື `closed`. |
| `data-placeholder` | Trigger, Value | ຍັງບໍ່ໄດ້ເລືອກຫຍັງ. |
| `data-highlighted` | Item | ການ highlight ດ້ວຍແປ້ນພິມ ຫຼື ຕົວຊີ້. |
| `data-selected`, `data-state` | Item | ຖືກເລືອກ (`checked`) ຫຼື ບໍ່. |
| `data-disabled` | Root parts, Item, Group | ສະຖານະຖືກປິດໃຊ້ງານ. |
| `data-side`, `data-align` | Popover | ຕຳແໜ່ງທີ່ຄຳນວນແລ້ວ. |
| `--omniselect-anchor-width` | Popover | ຄວາມກວ້າງຂອງ control, ສຳລັບ `matchWidth`. |
| `--omniselect-available-height` | Popover | ພື້ນທີ່ທີ່ເຫຼືອຢູ່ດ້ານຂອງ popover. |

### Combobox

ເພີ່ມ `Select.Input` ເພື່ອປ່ຽນ Select ໃຫ້ເປັນ combobox ທີ່ຄົ້ນຫາໄດ້ (WAI-ARIA editable combobox ພ້ອມ list autocomplete). Input ຈະຮັບ `role="combobox"` ແລະ ຮັກສາ focus; trigger ຈະກາຍເປັນປຸ່ມທຳມະດາທີ່ມີຊື່ຈາກ `triggerLabel`. ລາຍການຕ່າງໆຈະຖືກກັ່ນຕອງໃນຂະນະທີ່ຜູ້ໃຊ້ພິມ.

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
| `inputValue`, `defaultInputValue` | `string` | `""` | ຂໍ້ຄວາມຄົ້ນຫາ. ຖືກຄວບຄຸມເມື່ອມີການກຳນົດ `inputValue`. |
| `onInputChange` | `(text, reason) => void` | — | ເຫດຜົນ: `input`, `select`, `clear`, `close`, ຫຼື `reset`. |
| `filter` | `FilterFn \| false` | contains | ຟັງຊັນກຳນົດເອງ `(item, query) => boolean`, ຫຼື `false` ເພື່ອກັ່ນຕອງຈາກພາຍນອກ (ການຄົ້ນຫາແບບ async). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | ເປີດເມື່ອ input ໄດ້ຮັບ focus ຫຼື ໃນຂະນະທີ່ພິມ. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | ສິ່ງທີ່ input ສະແດງຫຼັງຈາກເລືອກ. |
| `restoreOnBlur` | `boolean` | `true` | ນຳປ້າຍຊື່ທີ່ເລືອກກັບຄືນມາເມື່ອ input ເສຍ focus. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Highlight ຜົນລັບທຳອິດໃນຂະນະທີ່ພິມ; ເລືອກລາຍການທີ່ highlight ເມື່ອກົດ Tab. |
| `triggerLabel` | `string` | `"Show options"` | ຊື່ທີ່ເຂົ້າເຖິງໄດ້ຂອງ trigger ໃນໂໝດ combobox. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ການພິມ | ແກ້ໄຂຂໍ້ຄວາມ ແລະ ເປີດລາຍການ | ກັ່ນຕອງລາຍການ |
| ArrowDown / ArrowUp | ເປີດຢູ່ລາຍການທຳອິດ / ສຸດທ້າຍ | ເລື່ອນ highlight |
| Alt+ArrowDown | ເປີດໂດຍບໍ່ highlight | — |
| Enter | ສົ່ງໃຫ້ form ຈັດການ | ເລືອກລາຍການທີ່ highlight ຢູ່ |
| Escape | ລ້າງຂໍ້ຄວາມ | ປິດ ແລະ ຟື້ນຟູປ້າຍຊື່ທີ່ເລືອກ |
| Tab | — | ປິດ; ເລືອກສະເພາະເມື່ອມີ `autoSelectOnTab` |
| Space | ພິມຍະຫວ່າງ | ພິມຍະຫວ່າງ |

ການກັ່ນຕອງບໍ່ແຍກແຍະວັນນະຍຸດ ແລະ ຕົວພິມໃຫຍ່/ນ້ອຍ. ລາຍການທີ່ຖືກກັ່ນຕອງອອກຍັງຄົງລົງທະບຽນຢູ່ແຕ່ບໍ່ render ຫຍັງ, ແລະ ກຸ່ມທີ່ບໍ່ມີລາຍການທີ່ກົງກັນຈະເຊື່ອງຕົວເອງ. ໃນລະຫວ່າງການປະສົມຄຳ IME, ປຸ່ມກົດ ແລະ ການກັ່ນຕອງຈະລໍຖ້າຈົນກວ່າການປະສົມຄຳຈະສິ້ນສຸດ. Server ຈະ render markup ແບບ select-only, ແລະ client effect ທຳອິດຈະປ່ຽນໄປເປັນຄວາມໝາຍຂອງ combobox.

### Popover search

ວາງ `Select.Input` ໄວ້ໃນ `Select.Popover`, ຢູ່ເທິງລາຍການ, ເພື່ອໃຫ້ມີຊ່ອງຄົ້ນຫາຝັງຢູ່ໃນ dropdown. Trigger ຍັງຄົງເປັນ select control ທຳມະດາ (placeholder, ຄ່າ ຫຼື chip). ການເປີດ popover ຈະ focus ໃສ່ input, ປຸ່ມລູກສອນ ແລະ Enter ເຮັດວຽກໄດ້ໃນຂະນະທີ່ພິມ, ຊ່ອງຄົ້ນຫາເລີ່ມຕົ້ນວ່າງເປົ່າສະເໝີ ແລະ ລ້າງທຸກຄັ້ງທີ່ປິດ, ແລະ ການເລືອກບໍ່ເຮັດໃຫ້ມັນເລື່ອນໜີ. Input ເປັນເຈົ້າຂອງ `role="combobox"` ໃນຂະນະທີ່ trigger ຮັກສາ label ແລະ ຄ່າຂອງມັນ, Backspace ໃນຊ່ອງຄົ້ນຫາບໍ່ລົບ chip, ແລະ focus ຈະກັບຄືນໄປຫາ trigger ເມື່ອປິດ. ໃນ combobox ແບບ inline, ການກົດບ່ອນໃດກໍໄດ້ເທິງ control (ທີ່ບໍ່ແມ່ນປຸ່ມ ຫຼື input) ຈະ focus ໃສ່ input ແລະ ເປີດລາຍການ. ຕົກແຕ່ງ style ຂອງ control ເປັນ container ມົນອັນດຽວ, ໃຊ້ `--omniselect-anchor-width` ສຳລັບຄວາມກວ້າງຂອງ popover, ແລະ ຕັ້ງຊ່ອງຄົ້ນຫາເປັນ `position: sticky`; ຕົວຢ່າງຕ່າງໆສະແດງໃຫ້ເຫັນທັງໝົດນີ້.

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

ຕັ້ງຄ່າ `multiple` ເພື່ອເລືອກເປັນ array ຂອງຄ່າ. ລາຍການຍັງຄົງເປີດຢູ່ຫຼັງຈາກເລືອກ, `Value` ຈະເຊື່ອມຕໍ່ປ້າຍຊື່ເຂົ້າກັນ, ແລະ `Value` ຍັງສົ່ງລາຍການທີ່ເລືອກໃຫ້ທ່ານເພື່ອ render chip. ຮູບແບບນີ້ແມ່ນ multiselectable listbox ຂອງ APG: `aria-multiselectable` ເທິງ list ແລະ `aria-selected` ເທິງແຕ່ລະລາຍການ.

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
| `multiple` | `boolean` | `false` | ເລືອກ array ຂອງຄ່າ; `closeOnSelect` ມີຄ່າເລີ່ມຕົ້ນເປັນ `false`. |
| `maxSelected` | `number` | — | ປິດໃຊ້ງານລາຍການທີ່ເຫຼືອເມື່ອເລືອກຄົບຈຳນວນນີ້ແລ້ວ. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | ການປະກາດ live-region ແບບສຸພາບເມື່ອເພີ່ມ ແລະ ລົບ; ຂຽນທັບຂໍ້ຄວາມສຳລັບ i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | ເປີດ | ສະຫຼັບການເລືອກລາຍການທີ່ highlight ຢູ່ ແລະ ເປີດຄ້າງໄວ້ |
| Shift+ArrowDown / Shift+ArrowUp | — | ເລື່ອນ ແລະ ເພີ່ມລາຍການເຂົ້າໃນການເລືອກ |
| Ctrl+A / Cmd+A | — | ເລືອກທຸກລາຍການທີ່ເຫັນຢູ່ (ເມື່ອບໍ່ມີ `maxSelected`) |
| Backspace | ລົບຄ່າສຸດທ້າຍເມື່ອ input ວ່າງ (combobox) | ລົບຄ່າສຸດທ້າຍເມື່ອ input ວ່າງ (combobox) |

### Forms

ການຕັ້ງຄ່າ `name` (ຫຼື `required`) ຈະເພີ່ມ `<select>` ດັ້ງເດີມທີ່ເຊື່ອງໄວ້ທາງສາຍຕາພາຍໃນ Root, ດັ່ງນັ້ນຄ່າຈຶ່ງເຂົ້າຮ່ວມໃນການສົ່ງ `<form>`, `FormData`, ການກວດສອບເງື່ອນໄຂ ແລະ ການ reset form ຄືກັນກັບ `NativeSelect`. ຫຼາຍຄ່າຈະຖືກສົ່ງເປັນລາຍການທີ່ຊ້ຳກັນ.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | ຊື່ຟີວ ແລະ id ຂອງ `<form>` ທີ່ເປັນເຈົ້າຂອງ. |
| `required` | `boolean` | `false` | ບລັອກການສົ່ງ form ໃນຂະນະທີ່ຍັງບໍ່ໄດ້ເລືອກຫຍັງ; trigger ຈະໄດ້ຮັບ `data-invalid` ແລະ focus. |
| `value` in FormData | keys | — | ແຕ່ລະຄ່າຈະຖືກສົ່ງເປັນ string ຂອງ `itemToKey`. |

ເມື່ອໃຊ້ `Select.Input`, ການເລືອກຈະລ້າງ input ແລະ ເປີດລາຍການຄ້າງໄວ້ຕາມຄ່າເລີ່ມຕົ້ນ (`selectionBehavior="clear-input"`). ການ reset form ຈະຟື້ນຟູ `defaultValue` (ແບບ controlled: ຈະເອີ້ນ `onValueChange` ດ້ວຍຄ່ານັ້ນ). Autofill ຜ່ານຟີວທີ່ເຊື່ອງໄວ້ຈະແປງ key ກັບໄປເປັນຄ່າ ແລະ ຂ້າມ key ທີ່ບໍ່ຮູ້ຈັກ.

### Async loading

`Select.LoadMore` ແມ່ນຕົວເຝົ້າສັງເກດ (sentinel) ສຳລັບຂໍ້ມູນແບ່ງໜ້າ. ວາງມັນໄວ້ທ້າຍສຸດພາຍໃນ `Select.List`; ມັນຈະເອີ້ນ `onLoadMore` ເມື່ອເລື່ອນເຂົ້າມາໃນມຸມມອງ (ຫຼື ເມື່ອແປ້ນພິມເລື່ອນຮອດລາຍການສຸດທ້າຍ) ໃນຂະນະທີ່ລາຍການເປີດຢູ່, `hasMore` ເປັນ `true`, ແລະ `isLoading` ເປັນ `false`. Library ບໍ່ເຄີຍ fetch ເອງ: ທ່ານເປັນຜູ້ຄວບຄຸມ request, ສະຖານະໜ້າ ແລະ ການ debounce.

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
| `isLoading` | `boolean` | **required** | ກຳລັງດຶງຂໍ້ມູນໜ້າຢູ່. |
| `hasMore` | `boolean` | **required** | ມີໜ້າຕໍ່ໄປອີກ. |
| `onLoadMore` | `() => void` | **required** | ດຶງຂໍ້ມູນໜ້າຕໍ່ໄປ. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | ໄລຍະດຶງຂໍ້ມູນລ່ວງໜ້າອ້ອມຮອບ scroll container. |
| `...div props` | — | — | ສົ່ງຕໍ່ໄປຍັງ sentinel, ເຊິ່ງມີ `aria-hidden`. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | ກຳລັງໂຫຼດໜ້າຢູ່. |
| `data-has-more` | LoadMore | ມີໜ້າຕໍ່ໄປອີກ. |
| `aria-busy` | List | ກຳລັງໂຫຼດໜ້າຢູ່. |

Request ທີ່ຊ້ຳກັນຈະຖືກບລັອກໃນຂະນະທີ່ `isLoading` ເປັນ `true`. ເມື່ອໜ້າໜຶ່ງໂຫຼດສຳເລັດແລ້ວ sentinel ຍັງເຫັນຢູ່ (ໜ້າສັ້ນ), ໜ້າຕໍ່ໄປຈະໂຫຼດໂດຍບໍ່ຕ້ອງເລື່ອນອີກ. ລາຍການຈະຖືກເພີ່ມເຂົ້າໂດຍບໍ່ຍ້າຍ highlight, ຕຳແໜ່ງການເລື່ອນ ຫຼື focus. List ຈະໄດ້ຮັບ `aria-busy` ໃນຂະນະທີ່ໂຫຼດ, `Empty` ຈະລໍຖ້າຈົນກວ່າການໂຫຼດຈະສິ້ນສຸດ, ແລະ live region ຈະປະກາດຄວາມຄືບໜ້າ (ຂຽນທັບດ້ວຍ `messages.loading` ແລະ `messages.loaded`). ສຳລັບການຄົ້ນຫາແບບ async, ໃຫ້ໃຊ້ `filter={false}` ຮ່ວມກັບ `onInputChange` ແລະ `LoadMore`; ຄ່າທີ່ເລືອກຈະຮັກສາປ້າຍຊື່ໄວ້ຜ່ານ `itemToString`.

### Notes

- ລາຍການຈະລົງທະບຽນໃນຂະນະທີ່ popover ຖືກ mount. ກ່ອນທີ່ຈະເປີດ, ຄ່າທີ່ເລືອກຍັງບໍ່ມີປ້າຍຊື່: ໃຫ້ສົ່ງ `itemToString`, ຫຼື ຕັ້ງ `forceMount` ເທິງ `Popover` ເພື່ອໃຫ້ລາຍການລົງທະບຽນໄວ້ຕະຫຼອດ (ວິທີນີ້ຍັງຊ່ວຍໃຫ້ type-ahead ເຮັດວຽກໃນຂະນະທີ່ປິດໄດ້ນຳ).
- `Popover` ຈະຍັງຄົງ mount ຢູ່ດ້ວຍ `data-state="closed"` ຈົນກວ່າ animation ຕອນປິດດ້ວຍ CSS ຈະສິ້ນສຸດ, ດັ່ງນັ້ນໃຫ້ເຮັດ animation ດ້ວຍ CSS ທຳມະດາ.
- Escape ແລະ ການກົດຂ້າງນອກຈະຜ່ານ layer stack ທີ່ໃຊ້ຮ່ວມກັນຂອງ Overlay. Select ພາຍໃນ Overlay `Dialog` ຈະປິດກ່ອນເມື່ອກົດ Escape. ພາຍໃນ modal Dialog, ໃຫ້ຕັ້ງ `portal={false}` (ຫຼື portal ເຂົ້າໄປໃນເນື້ອຫາຂອງ dialog), ເພາະວ່າ modal ຈະໝາຍອົງປະກອບລູກອື່ນໆຂອງ body ເປັນ inert.
- `Clear` ແລະ `Indicator` ຕ້ອງບໍ່ຢູ່ພາຍໃນ `Trigger`, ແລະ `Item`, `Group`, ແລະ `Empty` ຕ້ອງຢູ່ພາຍໃນ `List`; build ສຳລັບການພັດທະນາຈະແຈ້ງເຕືອນຖ້າຜິດ.

## Status

`NativeSelect`, `Select` (ເລືອກດ່ຽວ, ເລືອກຫຼາຍອັນ, form), ການຄົ້ນຫາ combobox ແລະ ການໂຫຼດແບບ async (`Select.LoadMore`) ພ້ອມໃຊ້ງານແລ້ວ. Package ຍັງ export type ຂອງ Overlay ດ້ານລຸ່ມນີ້ນຳ.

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

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — ກົດລະບຽບການຕິດຕັ້ງ ແລະ ການ import ສຳລັບ React.

## License

MIT © Zealakit
