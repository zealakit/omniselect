# @zealakit/omniselect-vanilla

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Select ແລະ Combobox ແບບ headless ສຳລັບ JavaScript ແລະ TypeScript ພື້ນຖານ. ທ່ານເປັນຜູ້ກຳນົດການຈັດຮູບແບບການສະແດງຜົນເອງ.

ຈັດຮູບແບບແຕ່ລະສ່ວນດ້ວຍ CSS ຂອງທ່ານເອງ ແລະ ຄຸນສົມບັດສະຖານະ `data-*`. Omniselect ບໍ່ໄດ້ແຖມ CSS, ໄອຄອນ ຫຼື animation ມານຳ.

> **Note**
> Omniselect ແມ່ນຊຸດ primitive ແບບ headless ທີ່ເນັ້ນສະເພາະສຳລັບ Select ແລະ Combobox, ສ້າງຂຶ້ນເທິງ Zealakit Overlay. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບແບບການສະແດງຜົນໄດ້ຢ່າງເຕັມທີ່. Virtualization, ຕົວເລືອກທີ່ສ້າງເອງໄດ້ ແລະ ຄອມໂພເນັນ tag ສຳເລັດຮູບຍັງບໍ່ທັນໄດ້ພັດທະນາ.
>
> Omniselect ບໍ່ແມ່ນສິ່ງທົດແທນສຳລັບ UI library ຫຼື design system ແບບເຕັມຮູບແບບ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ primitive ການເລືອກທີ່ເຂົ້າເຖິງໄດ້ງ່າຍໂດຍບໍ່ຕ້ອງນຳເຂົ້າຊຸດ UI ຂະໜາດໃຫຍ່, ຫຼື ເມື່ອ select ໃນ library ປັດຈຸບັນຂອງທ່ານປັບ style ໄດ້ຍາກ.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vanilla @zealakit/ui-engine
```

Peer dependency: `@zealakit/omniselect` ແລະ `@zealakit/ui-engine` (ບວກກັບ peer ຂອງ framework ຖ້າມີ). ຮອງຮັບ ESM ເທົ່ານັ້ນ.

## NativeSelect

`<select>` ທີ່ມີຄວາມໝາຍທາງໂຄງສ້າງພ້ອມ label ທີ່ເຊື່ອມໂຍງ, ຄ່າແບບ object ແລະ ພຶດຕິກຳຟອມພື້ນຖານ. ນຳເຂົ້າຈາກ entry `/native` ເພື່ອບໍ່ໃຫ້ Overlay ຖືກລວມເຂົ້າໃນ bundle ຂອງທ່ານ.

### Quick start

```html
<div id="fruit">
  <label>Fruit</label>
  <select name="fruit">
    <option value="apple" selected>Apple</option>
    <option value="banana">Banana</option>
  </select>
  <span data-part="indicator">▾</span>
</div>
```

```ts
import { createNativeSelect } from "@zealakit/omniselect-vanilla/native";

const handle = createNativeSelect(document.getElementById("fruit") as HTMLElement, {
  onValueChange: (value) => console.log(value),
});

handle.setValue("banana");
handle.destroy();
```

### Markup

| Marker | Element | Purpose |
| --- | --- | --- |
| ອົງປະກອບ root | ໃດກໍໄດ້ | ບັນຈຸ `<select>`. ອາດຈະເປັນຕົວ `<select>` ເອງເລີຍກໍໄດ້. |
| `label` | `label` | ເຊື່ອມໂຍງກັບ select ດ້ວຍ `for`. |
| `[data-part="indicator"]` | ໃດກໍໄດ້ | ຊ່ອງຕົກແຕ່ງ, ຈະຖືກຕັ້ງຄ່າເປັນ `aria-hidden`. |

### Props

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `onValueChange` | `(value: string \| string[]) => void` | — | ເອີ້ນໃຊ້ທຸກຄັ້ງທີ່ຜູ້ໃຊ້ປ່ຽນຄ່າ ແລະ ເມື່ອ reset ຟອມ. |

`createNativeSelect(root, options)` ສົ່ງຄືນ handle.

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| string[]` | key ປັດຈຸບັນ, ຫຼື array ຂອງ key ເມື່ອໃຊ້ `multiple`. |
| `setValue(value)` | `void` | ເລືອກຕາມ key. ບໍ່ເອີ້ນ `onValueChange`. |
| `setInvalid(invalid)` | `void` | ໝາຍຊ່ອງຂໍ້ມູນວ່າບໍ່ຖືກຕ້ອງ (`data-invalid`, `aria-invalid`). |
| `refresh()` | `void` | ອ່ານ `disabled`, `required` ແລະ ຄ່າທີ່ເລືອກຄືນໃໝ່. |
| `destroy()` | `void` | ລຶບ listener ອອກ. |

### Placeholder

ເພີ່ມ `selected` (ແລະ ປົກກະຕິແມ່ນ `disabled`) ໃສ່ option placeholder ທີ່ມີ `value` ວ່າງ. ຖ້າບໍ່ດັ່ງນັ້ນ browser ຈະເລືອກ option ທຳອິດທີ່ໃຊ້ງານໄດ້. Control ຈະໄດ້ຮັບ `data-placeholder` ໃນຂະນະທີ່ມັນຖືກເລືອກ.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | ສະຖານະປິດການໃຊ້ງານ. |
| `data-required` | Control, Label | ຊ່ອງຂໍ້ມູນທີ່ຈຳເປັນຕ້ອງປ້ອນ. |
| `data-invalid` | Control | ຕັ້ງຄ່າຫຼັງຈາກເຫດການ `invalid` ຂອງ browser, ລ້າງອອກເມື່ອມີການປ່ຽນແປງ. |
| `data-placeholder` | Control | ຄ່າດ່ຽວເປັນຄ່າວ່າງ. |

## Select

Select ແບບປັບແຕ່ງເອງພ້ອມ popover ລອຍຕົວ, ສ້າງຂຶ້ນເທິງ Overlay. ມັນໃຊ້ຮູບແບບ WAI-ARIA select-only combobox: ໂຟກັສຈະຢູ່ທີ່ trigger ແລະ ລາຍການທີ່ຖືກໄຮໄລ້ຈະຖືກປະກາດຜ່ານ `aria-activedescendant`. ນຳເຂົ້າຈາກ entry `/select`.

### Quick start

```html
<div id="fruit">
  <span data-part="label">Fruit</span>
  <div data-part="control">
    <button data-part="trigger"><span data-part="value">Pick a fruit</span></button>
    <button data-part="clear">×</button>
  </div>
  <div data-part="popover">
    <div data-part="list">
      <div data-part="item" data-value="apple">Apple <span data-part="item-indicator">✓</span></div>
      <div data-part="item" data-value="banana">Banana</div>
    </div>
  </div>
</div>
```

```ts
import { createSelect } from "@zealakit/omniselect-vanilla/select";

const select = createSelect(document.getElementById("fruit") as HTMLElement, {
  defaultValue: "apple",
  onValueChange: (value) => console.log(value),
});

select.destroy();
```

### Props

| Marker | Element | Purpose |
| --- | --- | --- |
| `[data-part="trigger"]` | `button` | **ຈຳເປັນ.** Trigger ທີ່ຮັບໂຟກັສໄດ້. |
| `[data-part="popover"]` | ໃດກໍໄດ້ | **ຈຳເປັນ.** ພື້ນຜິວລອຍຕົວ. |
| `[data-part="list"]` | ໃດກໍໄດ້ | **ຈຳເປັນ.** ຢູ່ພາຍໃນ popover. |
| `[data-part="item"]` | ໃດກໍໄດ້ | `data-value` ແມ່ນ key; `data-disabled` ຈະປິດການໃຊ້ງານມັນ. |
| `label`, `control`, `value`, `clear`, `indicator`, `group`, `group-label`, `item-indicator`, `empty` | ໃດກໍໄດ້ | ສ່ວນເສີມ, ຊອກຫາດ້ວຍ `data-part`. |

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string \| null` | `null` | ຄ່າເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຖືກຄວບຄຸມ. |
| `onValueChange` | `(value: string \| null) => void` | — | ເອີ້ນໃຊ້ເມື່ອຄ່າມີການປ່ຽນແປງ. |
| `defaultOpen` | `boolean` | `false` | ສະຖານະການເປີດເລີ່ມຕົ້ນ. |
| `onOpenChange` | `(open, reason) => void` | — | ເອີ້ນໃຊ້ພ້ອມສະຖານະໃໝ່ ແລະ ເຫດຜົນ: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty`, ຫຼື `imperative`. |
| `disabled`, `required` | `boolean` | `false` | ປ້ອງກັນການເປີດ ແລະ ການເລືອກ. |
| `closeOnSelect` | `boolean` | `true` | ປິດຫຼັງຈາກເລືອກ. |
| `allowsEmptyCollection` | `boolean` | `true` | ເມື່ອເປັນ `false`, popover ຈະບໍ່ເປີດຖ້າບໍ່ມີຫຍັງໃຫ້ສະແດງ. |
| `loop` | `boolean` | `false` | ວົນການນຳທາງດ້ວຍແປ້ນພິມເມື່ອເຖິງສົ້ນສຸດ. |
| `placement`, `offset`, `matchWidth` | native | see below | ຕຳແໜ່ງຂອງ popover ທີ່ຕ້ອງການ. |
| `portal` | `Element \| null` | `document.body` | `true` ຈະ portal ໄປທີ່ `document.body`, ຖ້າສົ່ງ element ຈະ portal ໄປບ່ອນນັ້ນ, `false` ຈະ render ຢູ່ບ່ອນເດີມ. |
| `clearLabel` | `string` | `"Clear selection"` | ຊື່ເຂົ້າເຖິງໄດ້ຂອງປຸ່ມ Clear. |

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| null` | key ທີ່ເລືອກໄວ້. |
| `setValue(value)` | `void` | ເລືອກຕາມ key. ບໍ່ເອີ້ນ `onValueChange`. |
| `setInvalid(invalid)` | `void` | ໝາຍຊ່ອງຂໍ້ມູນວ່າບໍ່ຖືກຕ້ອງ (`data-invalid`, `aria-invalid`). |
| `open()`, `close()` | `void` | ປ່ຽນການສະແດງຜົນ. |
| `refresh()` | `void` | ອ່ານລາຍການຄືນໃໝ່ຫຼັງຈາກປ່ຽນ markup. |
| `destroy()` | `void` | ລຶບ listener ແລະ overlay ອອກ. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | ເປີດຢູ່ລາຍການທີ່ເລືອກ, ລາຍການທຳອິດ ຫຼື ລາຍການສຸດທ້າຍ | ເລື່ອນໄຮໄລ້ |
| Home / End | ເປີດຢູ່ລາຍການທຳອິດ / ສຸດທ້າຍ | ໄປຫາລາຍການທຳອິດ / ສຸດທ້າຍ |
| PageDown / PageUp | — | ເລື່ອນເທື່ອລະສິບລາຍການ |
| Enter / Space | ເປີດ | ເລືອກລາຍການທີ່ໄຮໄລ້ |
| Alt+ArrowUp | — | ເລືອກລາຍການທີ່ໄຮໄລ້ແລ້ວປິດ |
| Tab | — | ເລືອກລາຍການທີ່ໄຮໄລ້, ປິດ ແລະ ຍ້າຍໂຟກັສຕໍ່ໄປ |
| Escape | — | ປິດ ແລະ ສົ່ງໂຟກັສກັບຄືນຫາ trigger |
| ຕົວອັກສອນທີ່ພິມໄດ້ | ເລືອກລາຍການທີ່ກົງກັນ | ໄຮໄລ້ລາຍການທີ່ກົງກັນ |
| Backspace / Delete | ລ້າງຄ່າເມື່ອມີ `Clear` ຕິດຕັ້ງຢູ່ | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` ຫຼື `closed`. |
| `data-placeholder` | Trigger, Value | ຍັງບໍ່ໄດ້ເລືອກຫຍັງເທື່ອ. |
| `data-highlighted` | Item | ໄຮໄລ້ຈາກແປ້ນພິມ ຫຼື ເມົ້າ. |
| `data-selected`, `data-state` | Item | ຖືກເລືອກ (`checked`) ຫຼື ບໍ່. |
| `data-disabled` | ສ່ວນຕ່າງໆຂອງ Root, Item, Group | ສະຖານະປິດການໃຊ້ງານ. |
| `data-side`, `data-align` | Popover | ຕຳແໜ່ງທີ່ຄຳນວນແລ້ວ. |
| `--omniselect-anchor-width` | Popover | ຄວາມກວ້າງຂອງ control, ສຳລັບ `matchWidth`. |
| `--omniselect-available-height` | Popover | ພື້ນທີ່ວ່າງທີ່ເຫຼືອຢູ່ດ້ານຂອງ popover. |

### Combobox

ເພີ່ມ `Select.Input` ເພື່ອປ່ຽນ Select ໃຫ້ເປັນ combobox ທີ່ຄົ້ນຫາໄດ້ (WAI-ARIA editable combobox ພ້ອມ list autocomplete). Input ຈະຮັບ `role="combobox"` ແລະ ຮັກສາໂຟກັສໄວ້; trigger ຈະກາຍເປັນປຸ່ມທຳມະດາທີ່ມີຊື່ຈາກ `triggerLabel`. ລາຍການຈະຖືກກອງຂະນະທີ່ຜູ້ໃຊ້ພິມ.

```html
<div data-part="control">
  <input data-part="input" type="text" placeholder="Search fruit" />
  <button data-part="trigger" type="button">▾</button>
</div>
```

### Combobox props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inputValue`, `defaultInputValue` | `string` | `""` | ຂໍ້ຄວາມຄົ້ນຫາ. ຖືກຄວບຄຸມເມື່ອກຳນົດ `inputValue`. |
| `onInputChange` | `(text, reason) => void` | — | ເຫດຜົນ: `input`, `select`, `clear`, `close`, ຫຼື `reset`. |
| `filter` | `FilterFn \| false` | contains | ຟັງຊັນກຳນົດເອງ `(item, query) => boolean`, ຫຼື `false` ເພື່ອກອງພາຍນອກ (ຄົ້ນຫາແບບ async). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | ເປີດເມື່ອ input ໄດ້ຮັບໂຟກັສ ຫຼື ຂະນະທີ່ກຳລັງພິມ. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | ສິ່ງທີ່ input ສະແດງຫຼັງຈາກເລືອກ. |
| `restoreOnBlur` | `boolean` | `true` | ໃສ່ປ້າຍຊື່ທີ່ເລືອກໄວ້ກັບຄືນເມື່ອ input ເສຍໂຟກັສ. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | ໄຮໄລ້ຜົນລັບທຳອິດຂະນະພິມ; ເລືອກລາຍການທີ່ໄຮໄລ້ເມື່ອກົດ Tab. |
| `triggerLabel` | `string` | `"Show options"` | ຊື່ເຂົ້າເຖິງໄດ້ຂອງ trigger ໃນໂໝດ combobox. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ການພິມ | ແກ້ໄຂຂໍ້ຄວາມ ແລະ ເປີດລາຍການ | ກອງລາຍການ |
| ArrowDown / ArrowUp | ເປີດຢູ່ລາຍການທຳອິດ / ສຸດທ້າຍ | ເລື່ອນໄຮໄລ້ |
| Alt+ArrowDown | ເປີດໂດຍບໍ່ມີໄຮໄລ້ | — |
| Enter | ປ່ອຍໃຫ້ຟອມຈັດການ | ເລືອກລາຍການທີ່ໄຮໄລ້ |
| Escape | ລ້າງຂໍ້ຄວາມ | ປິດ ແລະ ກູ້ຄືນປ້າຍຊື່ທີ່ເລືອກ |
| Tab | — | ປິດ; ເລືອກສະເພາະເມື່ອມີ `autoSelectOnTab` |
| Space | ພິມຍະຫວ່າງ | ພິມຍະຫວ່າງ |

ການກອງບໍ່ຈຳແນກເຄື່ອງໝາຍສຽງ ແລະ ຕົວພິມໃຫຍ່/ນ້ອຍ. ລາຍການທີ່ຖືກກອງອອກຍັງຄົງລົງທະບຽນຢູ່ແຕ່ບໍ່ render ຫຍັງ, ແລະ ກຸ່ມທີ່ບໍ່ມີລາຍການກົງກັນຈະເຊື່ອງຕົວມັນເອງ. ໃນລະຫວ່າງການພິມ IME, ປຸ່ມ ແລະ ການກອງຈະລໍຖ້າໃຫ້ການປະກອບຄຳສິ້ນສຸດລົງ. Server ຈະ render markup ແບບ select-only, ແລະ effect ທຳອິດໃນ client ຈະປ່ຽນເປັນຄວາມໝາຍ combobox.

### Popover search

ວາງ `Select.Input` ໄວ້ພາຍໃນ `Select.Popover`, ຢູ່ເທິງລາຍການ, ເພື່ອໃຫ້ມີຊ່ອງຄົ້ນຫາຝັງຢູ່ໃນ dropdown. Trigger ຍັງຄົງເປັນ select control ທຳມະດາ (placeholder, ຄ່າ ຫຼື chip). ການເປີດ popover ຈະໂຟກັສໃສ່ input, ປຸ່ມລູກສອນ ແລະ Enter ເຮັດວຽກຂະນະພິມ, ຊ່ອງຄົ້ນຫາເລີ່ມຕົ້ນວ່າງເປົ່າສະເໝີ ແລະ ລ້າງທຸກຄັ້ງທີ່ປິດ, ແລະ ການເລືອກບໍ່ເຄີຍເຮັດໃຫ້ມັນເລື່ອນ. Input ຈະຖື `role="combobox"` ໃນຂະນະທີ່ trigger ຮັກສາປ້າຍຊື່ ແລະ ຄ່າຂອງມັນໄວ້, Backspace ໃນຊ່ອງຄົ້ນຫາຈະບໍ່ລຶບ chip, ແລະ ໂຟກັສຈະກັບຄືນຫາ trigger ເມື່ອປິດ. ໃນ combobox ແບບ inline, ການກົດບ່ອນໃດກໍໄດ້ເທິງ control (ທີ່ບໍ່ແມ່ນປຸ່ມ ຫຼື input) ຈະໂຟກັສ input ແລະ ເປີດລາຍການ. ຈັດຮູບແບບ control ເປັນ container ຂອບມົນອັນດຽວ, ໃຊ້ `--omniselect-anchor-width` ສຳລັບຄວາມກວ້າງຂອງ popover, ແລະ ຕັ້ງຊ່ອງຄົ້ນຫາເປັນ `position: sticky`; ຕົວຢ່າງສະແດງໃຫ້ເຫັນທັງໝົດນີ້.

```html
<div data-part="control">
  <button data-part="trigger" type="button"><span data-part="value">Pick a fruit</span></button>
</div>
<div data-part="popover">
  <div class="search"><input data-part="input" type="text" placeholder="Search…" /></div>
  <div data-part="list">
    <div data-part="item" data-value="apple">Apple</div>
    <div data-part="empty">No results</div>
  </div>
</div>
```

### Multiple selection

ຕັ້ງຄ່າ `multiple` ເພື່ອເລືອກ array ຂອງຄ່າ. ລາຍການຈະຍັງເປີດຢູ່ຫຼັງຈາກເລືອກ, `Value` ຈະເຊື່ອມຕໍ່ປ້າຍຊື່ເຂົ້າກັນ, ແລະ `Value` ຍັງເປີດເຜີຍລາຍການທີ່ເລືອກໄວ້ເພື່ອໃຫ້ທ່ານສາມາດ render chip ໄດ້. ຮູບແບບແມ່ນ multiselectable listbox ຂອງ APG: `aria-multiselectable` ເທິງ list ແລະ `aria-selected` ເທິງແຕ່ລະລາຍການ.

```ts
const select = createSelect(root, {
  multiple: true,
  name: "fruits",
  defaultValue: ["apple"],
  onValueChange: (keys) => console.log(keys),
});

select.getValue(); // ["apple"]
```

### Multiple props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | ເລືອກ array ຂອງຄ່າ; `closeOnSelect` ມີຄ່າເລີ່ມຕົ້ນເປັນ `false`. |
| `maxSelected` | `number` | — | ປິດການໃຊ້ງານລາຍການທີ່ເຫຼືອເມື່ອເລືອກຄົບຈຳນວນນີ້. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | ການປະກາດ live-region ແບບສຸພາບສຳລັບການເພີ່ມ ແລະ ລຶບ; ກຳນົດຂໍ້ຄວາມທັບສຳລັບ i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | ເປີດ | ສະຫຼັບລາຍການທີ່ໄຮໄລ້ ແລະ ເປີດລາຍການຄ້າງໄວ້ |
| Shift+ArrowDown / Shift+ArrowUp | — | ເລື່ອນ ແລະ ເພີ່ມລາຍການເຂົ້າໃນການເລືອກ |
| Ctrl+A / Cmd+A | — | ເລືອກທຸກລາຍການທີ່ສະແດງຢູ່ (ເມື່ອບໍ່ມີ `maxSelected`) |
| Backspace | ລຶບຄ່າສຸດທ້າຍເມື່ອ input ວ່າງ (combobox) | ລຶບຄ່າສຸດທ້າຍເມື່ອ input ວ່າງ (combobox) |

### Forms

ການຕັ້ງຄ່າ `name` (ຫຼື `required`) ຈະເພີ່ມ `<select>` ພື້ນຖານທີ່ເຊື່ອງໄວ້ທາງສາຍຕາພາຍໃນ Root, ດັ່ງນັ້ນຄ່າຈຶ່ງມີສ່ວນຮ່ວມໃນການສົ່ງ `<form>`, `FormData`, ການກວດສອບຂໍ້ຈຳກັດ ແລະ ການ reset ຟອມຄືກັນກັບ `NativeSelect` ທຸກປະການ. ຫຼາຍຄ່າຈະຖືກສົ່ງເປັນລາຍການທີ່ຊ້ຳກັນ.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | ຊື່ຊ່ອງຂໍ້ມູນ ແລະ id ຂອງ `<form>` ທີ່ເປັນເຈົ້າຂອງ. |
| `required` | `boolean` | `false` | ບລັອກການສົ່ງຟອມເມື່ອຍັງບໍ່ໄດ້ເລືອກຫຍັງ; trigger ຈະໄດ້ຮັບ `data-invalid` ແລະ ໂຟກັສ. |
| `value` in FormData | keys | — | ແຕ່ລະຄ່າຈະຖືກສົ່ງເປັນ string `itemToKey` ຂອງມັນ. |

ດ້ວຍ `Select.Input`, ການເລືອກຈະລ້າງ input ແລະ ເປີດລາຍການຄ້າງໄວ້ຕາມຄ່າເລີ່ມຕົ້ນ (`selectionBehavior="clear-input"`). ການ reset ຟອມຈະກູ້ຄືນ `defaultValue` (ແບບ controlled: ຈະເອີ້ນ `onValueChange` ດ້ວຍຄ່ານັ້ນ). ການ autofill ຜ່ານຊ່ອງທີ່ເຊື່ອງໄວ້ຈະຈັບຄູ່ key ກັບຄືນເປັນຄ່າ ແລະ ຂ້າມ key ທີ່ບໍ່ຮູ້ຈັກ.

### Async loading

`Select.LoadMore` ແມ່ນຕົວເຝົ້າລະວັງ (sentinel) ສຳລັບຂໍ້ມູນທີ່ແບ່ງໜ້າ. ວາງມັນໄວ້ທ້າຍສຸດພາຍໃນ `Select.List`; ມັນຈະເອີ້ນ `onLoadMore` ເມື່ອເລື່ອນເຂົ້າມາໃນມຸມມອງ (ຫຼື ເມື່ອແປ້ນພິມໄປຮອດລາຍການສຸດທ້າຍ) ໃນຂະນະທີ່ລາຍການເປີດຢູ່, `hasMore` ເປັນ `true`, ແລະ `isLoading` ເປັນ `false`. Library ບໍ່ເຄີຍ fetch ເອງ: ທ່ານເປັນຜູ້ຄວບຄຸມ request, ສະຖານະໜ້າ ແລະ debounce.

```ts
const select = createSelect(root, {
  onLoadMore: () => {
    select.setLoadMore({ isLoading: true });
    fetchPage().then((rows) => {
      appendItems(rows);
      select.setLoadMore({ isLoading: false, hasMore: rows.length > 0 });
    });
  },
});

select.setLoadMore({ hasMore: true });
```

### LoadMore props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onLoadMore` | `() => void` | — | ໂຫຼດໜ້າຕໍ່ໄປ. ຕ້ອງມີ sentinel `[data-part="load-more"]` ຢູ່ທ້າຍສຸດຂອງ list. |
| `setLoadMore({ isLoading, hasMore })` | `(state) => void` | — | ລາຍງານສະຖານະໜ້າ; ບລັອກ request ຊ້ຳຊ້ອນຂະນະກຳລັງໂຫຼດ. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | ກຳລັງໂຫຼດໜ້າໜຶ່ງຢູ່. |
| `data-has-more` | LoadMore | ຍັງມີໜ້າອື່ນອີກ. |
| `aria-busy` | List | ກຳລັງໂຫຼດໜ້າໜຶ່ງຢູ່. |

Request ຊ້ຳຊ້ອນຈະຖືກບລັອກໃນຂະນະທີ່ `isLoading` ເປັນ `true`. ເມື່ອໜ້າໜຶ່ງໂຫຼດແລ້ວ ແລະ sentinel ຍັງຄົງເບິ່ງເຫັນຢູ່ (ໜ້າສັ້ນ), ໜ້າຕໍ່ໄປຈະໂຫຼດໂດຍບໍ່ຕ້ອງເລື່ອນອີກ. ລາຍການຈະຖືກເພີ່ມເຂົ້າໂດຍບໍ່ຍ້າຍໄຮໄລ້, ຕຳແໜ່ງເລື່ອນ ຫຼື ໂຟກັສ. List ຈະໄດ້ຮັບ `aria-busy` ຂະນະກຳລັງໂຫຼດ, `Empty` ຈະລໍຖ້າຈົນກວ່າການໂຫຼດຈະສິ້ນສຸດ, ແລະ live region ຈະປະກາດຄວາມຄືບໜ້າ (ກຳນົດທັບໄດ້ດ້ວຍ `messages.loading` ແລະ `messages.loaded`). ສຳລັບການຄົ້ນຫາແບບ async, ໃຫ້ປະສົມ `filter={false}` ກັບ `onInputChange` ແລະ `LoadMore`; ຄ່າທີ່ເລືອກໄວ້ຈະຮັກສາປ້າຍຊື່ຜ່ານ `itemToString`.

### Notes

- ລາຍການຈະລົງທະບຽນໃນຂະນະທີ່ popover ຖືກ mount. ຈົນກວ່າຈະເປີດ, ຄ່າທີ່ເລືອກຈະຍັງບໍ່ມີປ້າຍຊື່: ໃຫ້ສົ່ງ `itemToString`, ຫຼື ຕັ້ງ `forceMount` ໃນ `Popover` ເພື່ອໃຫ້ລາຍການລົງທະບຽນຢູ່ສະເໝີ (ວິທີນີ້ຍັງຊ່ວຍໃຫ້ type-ahead ເຮັດວຽກໄດ້ຂະນະປິດ).
- `Popover` ຈະຍັງຄົງ mount ດ້ວຍ `data-state="closed"` ຈົນກວ່າ CSS exit animation ຈະຈົບ, ດັ່ງນັ້ນໃຫ້ເຮັດ animation ດ້ວຍ CSS ທຳມະດາ.
- Escape ແລະ ການກົດພາຍນອກຈະຜ່ານ shared layer stack ຂອງ Overlay. Select ພາຍໃນ `Dialog` ຂອງ Overlay ຈະປິດກ່ອນເມື່ອກົດ Escape. ພາຍໃນ modal Dialog, ໃຫ້ຕັ້ງ `portal={false}` (ຫຼື portal ເຂົ້າໄປໃນເນື້ອຫາຂອງ dialog), ເພາະວ່າ modal ຈະໝາຍລູກອື່ນໆຂອງ body ເປັນ inert.
- `Clear` ແລະ `Indicator` ຕ້ອງບໍ່ຢູ່ພາຍໃນ `Trigger`, ແລະ `Item`, `Group`, ແລະ `Empty` ຕ້ອງຢູ່ພາຍໃນ `List`; build ສຳລັບ development ຈະແຈ້ງເຕືອນຖ້າຜິດຈາກນີ້.
- ຄ່າຕ່າງໆແມ່ນ string. ລາຍການຢູ່ໃນ markup ແລະ ຖືກອ່ານຄືນໃໝ່ດ້ວຍ `refresh()`; popover ຈະເຊື່ອງທັນທີເມື່ອປິດ, ດັ່ງນັ້ນມັນຈຶ່ງບໍ່ມີ exit animation.

## Status

`NativeSelect`, `Select` (ເລືອກດ່ຽວ, ເລືອກຫຼາຍ, ຟອມ), ການຄົ້ນຫາ combobox ແລະ ການໂຫຼດແບບ async (`Select.LoadMore`) ພ້ອມໃຊ້ງານແລ້ວ. Package ນີ້ຍັງ export ປະເພດຂອງ Overlay ຂ້າງລຸ່ມນີ້.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vanilla` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — ກົດລະບຽບການຕິດຕັ້ງ ແລະ ການນຳເຂົ້າສຳລັບ Vanilla.

## License

MIT © Zealakit
