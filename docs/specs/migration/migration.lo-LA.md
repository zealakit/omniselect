# Migration guide — omniselect 1.0.0 (engine, no overlay)

Omniselect `1.0.0-beta.3` ລອຍ listbox ເທິງ `@zealakit/ui-engine` (ການຕັດສິນໃຈ X4) ແທນ adapter `@zealakit/overlay-*` ທີ່ເຜີຍແຜ່ໄວ້. API ຂອງ component ບໍ່ປ່ຽນແປງ; ມີພຽງ peer, ບາງ re-export ແລະ ສອງພຶດຕິກຳທີ່ປ່ຽນໄປ.

## 1. Install the engine as a peer

```bash
npm i @zealakit/omniselect @zealakit/ui-engine @zealakit/omniselect-react
```

- `@zealakit/omniselect` ແລະ `@zealakit/ui-engine` ເປັນ **peer** (`^1.0.0-beta.3`): ຕິດຕັ້ງ `@zealakit/ui-engine` ຄັ້ງດຽວຕໍ່ແອັບ ເພື່ອໃຫ້ທຸກແພັກເກດ Zealakit ໃຊ້ layer stack ແລະ live region ຮ່ວມກັນ.
- **ລຶບ `@zealakit/overlay-*` ອອກ** ຖ້າ omniselect ເປັນແພັກເກດດຽວທີ່ຕ້ອງການມັນ. ບໍ່ມີ adapter ຂອງ omniselect ທີ່ຂຶ້ນກັບ overlay ອີກຕໍ່ໄປ ແລະ ບໍ່ມີ `@zealakit/overlay` ໃນ dependency graph.

## 2. Re-exports that moved

| Before | After |
| --- | --- |
| `DismissReason` re-export ຈາກ `@zealakit/overlay-<fw>` | `SelectDismissReason` (ສີ່ເຫດຜົນສະເພາະຂອງ omniselect). `DismissReason` ຍັງມີຢູ່ເປັນ **alias ທີ່ເລີກໃຊ້ແລ້ວ (deprecated)**, ດັ່ງນັ້ນ `import type { DismissReason }` ຈຶ່ງຍັງ compile ໄດ້ |
| `Placement` re-export ຈາກ overlay | `Placement` ຈາກ `@zealakit/ui-engine/position` (ເສັ້ນທາງ import ສຳລັບທ່ານບໍ່ປ່ຽນ: adapter ຍັງ re-export type ນີ້ຢູ່) |
| Type `Animation*` | ຍັງ re-export ໃນບ່ອນທີ່ເຄີຍມີ, ແຕ່ບໍ່ມີ prop ໃດຂອງ omniselect ໃຊ້ພວກມັນ. ອະນິເມຊັນອອກໃຊ້ CSS ເທົ່ານັ້ນ |

## 3. Behaviour changes

- **ID ທີ່ສ້າງຂຶ້ນ** ເປັນ `zealakit-omniselect-N` ແທນ `omniselect-N`. `aria-controls` ແລະ `aria-activedescendant` ຍັງຊີ້ໄປຫາ element ທີ່ຖືກຕ້ອງ.
- **ການປະກາດ** (ໂໝດ multiple) ຜ່ານ polite live region ອັນດຽວຂອງ engine ແທນ region ພາຍໃນແຕ່ລະ Select. Element `data-part="live-region"` ຍັງຖືກ render ແຕ່ວ່າງເປົ່າ ແລະ ເລີກໃຊ້ແລ້ວ; ຂໍ້ຄວາມຈະລຶບອອກຫຼັງຈາກ 7 ວິນາທີ. ຖ້າທ່ານເຄີຍໃສ່ style ຫຼື query element ນັ້ນ, ໃຫ້ຢຸດໃຊ້.
- **Escape ແລະ ການກົດພາຍນອກ** ຖືກຕັດສິນໂດຍ layer stack ຂອງ engine. Escape ໜຶ່ງຄັ້ງປິດໜຶ່ງ layer — Select ພາຍໃນ Dialog ຂອງ overlay (ເມື່ອ overlay ໃຊ້ engine ແລ້ວ) ຈະປິດກ່ອນ, ແລະ ການກົດພາຍໃນ Dialog ແຕ່ນອກ Select ຈະປິດສະເພາະ Select.
- **ການພັບສຳນຽງ (accent folding)** ຕອນນີ້ລວມເອົາຕົວ `đ` ພາສາຫວຽດນາມໃນທຸກບ່ອນ (filter ແລະ typeahead), ກົງກັບທຸກແພັກເກດ Zealakit ອື່ນໆ: `"dau"` ກົງກັບ `"Đậu"`.

## 4. What did not change

- ພື້ນຜິວ component ແລະ prop ສາທາລະນະ (`Select.Root/Control/Trigger/Value/Popover/List/Item/…`, `NativeSelect`).
- `closeOnSelect`, `openOnFocus`, `openOnInput`, `selectionBehavior`, `loop`, `matchWidth`, `portal`, `placement`, `offset` ແລະ prop ທີ່ເຫຼືອ.
- ອະນິເມຊັນອອກແບບ CSS ເທົ່ານັ້ນ: popover ຈະຖືກເຊື່ອງແບບ synchronous ເມື່ອບໍ່ມີອະນິເມຊັນ ແລະ ລໍຖ້າ `animationend`/`transitionend` ເມື່ອມີ.

## 5. Verify your app

1. `npm ls @zealakit/overlay` ບໍ່ພິມຫຍັງອອກມາ.
2. `npm ls @zealakit/ui-engine` ພິມອອກມາພຽງສຳເນົາດຽວ.
3. ແປ້ນພິມ: ເປີດ Select, ກົດ Escape ໜຶ່ງຄັ້ງ — ປິດສະເພາະ Select ເທົ່ານັ້ນ.
4. ຕົວອ່ານໜ້າຈໍ: ການເພີ່ມ/ລຶບໃນ multi-select ຍັງປະກາດໜຶ່ງຄັ້ງຕໍ່ການປ່ຽນແປງ.
