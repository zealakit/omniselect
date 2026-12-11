# Migration guide — omniselect 1.0.0 (engine, no overlay)

Omniselect `1.0.0-beta.3` размещает выпадающий список поверх `@zealakit/ui-engine` (решение X4) вместо опубликованных адаптеров `@zealakit/overlay-*`. API компонентов не изменился; изменились peer-зависимость, часть реэкспортов и два аспекта поведения.

## 1. Install the engine as a peer

```bash
npm i @zealakit/omniselect @zealakit/ui-engine @zealakit/omniselect-react
```

- `@zealakit/omniselect` и `@zealakit/ui-engine` являются **peer**-зависимостями (`^1.0.0-beta.3`): установите `@zealakit/ui-engine` один раз на приложение, чтобы все пакеты Zealakit разделяли один стек слоёв и одну live region.
- **Удалите `@zealakit/overlay-*`**, если omniselect был единственным пакетом, которому он требовался. Ни один адаптер omniselect больше не зависит от overlay, и `@zealakit/overlay` отсутствует в графе зависимостей.

## 2. Re-exports that moved

| Before | After |
| --- | --- |
| `DismissReason`, реэкспортированный из `@zealakit/overlay-<fw>` | `SelectDismissReason` (четыре собственные причины omniselect). `DismissReason` сохраняется как **устаревший псевдоним**, поэтому `import type { DismissReason }` продолжает компилироваться |
| `Placement`, реэкспортированный из overlay | `Placement` из `@zealakit/ui-engine/position` (путь импорта для вас не изменился: адаптер по-прежнему реэкспортирует этот тип) |
| Типы `Animation*` | По-прежнему реэкспортируются там, где существовали, но ни один проп omniselect их не использует. Анимация закрытия работает только через CSS |

## 3. Behaviour changes

- **Сгенерированные id** имеют вид `zealakit-omniselect-N` вместо `omniselect-N`. `aria-controls` и `aria-activedescendant` по-прежнему указывают на нужные элементы.
- **Объявления** (в режиме multiple) проходят через единую polite live region движка вместо области внутри каждого Select. Элемент `data-part="live-region"` всё ещё рендерится, но пуст и объявлен устаревшим; сообщения теперь очищаются через 7 с. Если вы стилизовали или запрашивали этот элемент, прекратите.
- **Escape и нажатия снаружи** обрабатываются стеком слоёв движка. Одно нажатие Escape закрывает один слой — Select внутри Dialog из overlay (когда overlay тоже перейдёт на engine) закрывается первым, а нажатие внутри Dialog, но вне Select закрывает только Select.
- **Свёртывание диакритики (accent folding)** теперь везде включает вьетнамскую `đ` (фильтрация и typeahead), как и во всех остальных пакетах Zealakit: `"dau"` совпадает с `"Đậu"`.

## 4. What did not change

- Публичные компоненты и пропы (`Select.Root/Control/Trigger/Value/Popover/List/Item/…`, `NativeSelect`).
- `closeOnSelect`, `openOnFocus`, `openOnInput`, `selectionBehavior`, `loop`, `matchWidth`, `portal`, `placement`, `offset` и остальные пропы.
- CSS-анимация закрытия: popover скрывается синхронно, если анимация не задана, и ждёт `animationend`/`transitionend`, если она есть.

## 5. Verify your app

1. `npm ls @zealakit/overlay` ничего не выводит.
2. `npm ls @zealakit/ui-engine` выводит ровно одну копию.
3. Клавиатура: откройте Select, нажмите Escape один раз — закрывается только Select.
4. Скринридер: добавление/удаление в multi-select по-прежнему объявляется один раз за изменение.
