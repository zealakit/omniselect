# @zealakit/omniselect-vanilla

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless-компоненты Select и Combobox для ванильного JavaScript и TypeScript. Внешний вид полностью на вашей стороне.

Стилизуйте части с помощью собственного CSS и атрибутов состояния `data-*`. Omniselect не поставляет CSS, иконки или анимации.

> **Note**
> Omniselect — это сфокусированный набор headless-примитивов для Select и Combobox, построенный на Zealakit Overlay. Он не содержит CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете визуальную часть. Виртуализация, создаваемые пользователем опции и встроенные компоненты тегов не реализованы.
>
> Omniselect не заменяет полноценную UI-библиотеку или дизайн-систему. Используйте его, когда вам нужны доступные примитивы выбора без подключения крупного UI-кита или когда стандартный select в вашей текущей библиотеке сложно перестилизовать.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vanilla @zealakit/ui-engine
```

Peer-зависимости: `@zealakit/omniselect` и `@zealakit/ui-engine` (плюс peer-зависимость фреймворка, если применимо). Только ESM.

## NativeSelect

Семантический `<select>` со связанным label, объектными значениями и нативным поведением формы. Импортируйте из точки входа `/native`, чтобы не включать Overlay в ваш бандл.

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
| корневой элемент | любой | Содержит `<select>`. Может быть самим `<select>`. |
| `label` | `label` | Связывается с select через `for`. |
| `[data-part="indicator"]` | любой | Декоративный слот, получает `aria-hidden`. |

### Props

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `onValueChange` | `(value: string \| string[]) => void` | — | Вызывается при каждом изменении пользователем и при сбросе формы. |

`createNativeSelect(root, options)` возвращает handle.

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| string[]` | Текущий ключ или массив ключей при `multiple`. |
| `setValue(value)` | `void` | Выбрать по ключу. Не вызывает `onValueChange`. |
| `setInvalid(invalid)` | `void` | Отметить поле как невалидное (`data-invalid`, `aria-invalid`). |
| `refresh()` | `void` | Перечитать `disabled`, `required` и выбранное значение. |
| `destroy()` | `void` | Удалить слушатели. |

### Placeholder

Добавьте `selected` (и обычно `disabled`) к опции-плейсхолдеру с пустым `value`. Иначе браузеры выберут первую доступную опцию. Контрол получает `data-placeholder`, пока выбрана эта опция.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | Отключенное состояние. |
| `data-required` | Control, Label | Поле обязательно для заполнения. |
| `data-invalid` | Control | Устанавливается после события браузера `invalid`, снимается при изменении. |
| `data-placeholder` | Control | Одиночное значение пустое. |

## Select

Кастомный select с всплывающим popover, построенный на Overlay. Он использует паттерн WAI-ARIA select-only combobox: фокус остается на trigger, а подсвеченный элемент объявляется через `aria-activedescendant`. Импортируйте из точки входа `/select`.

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
| `[data-part="trigger"]` | `button` | **Обязательно.** Фокусируемый trigger. |
| `[data-part="popover"]` | любой | **Обязательно.** Всплывающая поверхность. |
| `[data-part="list"]` | любой | **Обязательно.** Находится внутри popover. |
| `[data-part="item"]` | любой | `data-value` — ключ; `data-disabled` отключает его. |
| `label`, `control`, `value`, `clear`, `indicator`, `group`, `group-label`, `item-indicator`, `empty` | любой | Опциональные части, находятся по `data-part`. |

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string \| null` | `null` | Начальное значение в неконтролируемом режиме. |
| `onValueChange` | `(value: string \| null) => void` | — | Вызывается при изменении значения. |
| `defaultOpen` | `boolean` | `false` | Начальное состояние открытия. |
| `onOpenChange` | `(open, reason) => void` | — | Вызывается с новым состоянием и причиной: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` или `imperative`. |
| `disabled`, `required` | `boolean` | `false` | Блокирует открытие и выбор. |
| `closeOnSelect` | `boolean` | `true` | Закрывать после выбора. |
| `allowsEmptyCollection` | `boolean` | `true` | При `false` popover не открывается, если нечего показать. |
| `loop` | `boolean` | `false` | Зацикливать клавиатурную навигацию на краях. |
| `placement`, `offset`, `matchWidth` | native | see below | Предпочтительное расположение popover. |
| `portal` | `Element \| null` | `document.body` | `true` переносит в `document.body`, элемент переносит туда, `false` рендерит на месте. |
| `clearLabel` | `string` | `"Clear selection"` | Доступное имя кнопки Clear. |

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| null` | Выбранный ключ. |
| `setValue(value)` | `void` | Выбрать по ключу. Не вызывает `onValueChange`. |
| `setInvalid(invalid)` | `void` | Отметить поле как невалидное (`data-invalid`, `aria-invalid`). |
| `open()`, `close()` | `void` | Изменить видимость. |
| `refresh()` | `void` | Перечитать элементы после изменения разметки. |
| `destroy()` | `void` | Удалить слушатели и overlay. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Открывает на выбранном, первом или последнем элементе | Перемещает подсветку |
| Home / End | Открывает на первом / последнем элементе | Переходит к первому / последнему элементу |
| PageDown / PageUp | — | Перемещает на десять элементов |
| Enter / Space | Открывает | Выбирает подсвеченный элемент |
| Alt+ArrowUp | — | Выбирает подсвеченный элемент и закрывает |
| Tab | — | Выбирает подсвеченный элемент, закрывает и переводит фокус дальше |
| Escape | — | Закрывает и возвращает фокус на trigger |
| Печатные символы | Выбирает подходящий элемент | Подсвечивает подходящий элемент |
| Backspace / Delete | Очищает, если смонтирован `Clear` | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` или `closed`. |
| `data-placeholder` | Trigger, Value | Ничего не выбрано. |
| `data-highlighted` | Item | Подсветка с клавиатуры или указателя. |
| `data-selected`, `data-state` | Item | Выбран (`checked`) или нет. |
| `data-disabled` | Части Root, Item, Group | Отключенное состояние. |
| `data-side`, `data-align` | Popover | Вычисленное расположение. |
| `--omniselect-anchor-width` | Popover | Ширина control для `matchWidth`. |
| `--omniselect-available-height` | Popover | Оставшееся место со стороны popover. |

### Combobox

Добавьте `Select.Input`, чтобы превратить Select в комбобокс с поиском (паттерн WAI-ARIA editable combobox with list autocomplete). Поле ввода получает `role="combobox"` и удерживает фокус; trigger становится обычной кнопкой с подписью из `triggerLabel`. Элементы фильтруются по мере ввода.

```html
<div data-part="control">
  <input data-part="input" type="text" placeholder="Search fruit" />
  <button data-part="trigger" type="button">▾</button>
</div>
```

### Combobox props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inputValue`, `defaultInputValue` | `string` | `""` | Текст поиска. Контролируется, если задано `inputValue`. |
| `onInputChange` | `(text, reason) => void` | — | Причина: `input`, `select`, `clear`, `close` или `reset`. |
| `filter` | `FilterFn \| false` | contains | Пользовательская `(item, query) => boolean` или `false` для внешней фильтрации (асинхронный поиск). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Открывать при получении фокуса полем ввода или при вводе текста. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Что показывает поле ввода после выбора. |
| `restoreOnBlur` | `boolean` | `true` | Возвращать выбранную подпись при потере фокуса. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Подсвечивать первое совпадение при вводе; выбирать подсвеченный элемент по Tab. |
| `triggerLabel` | `string` | `"Show options"` | Доступное имя trigger в режиме комбобокса. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Ввод текста | Редактирует текст и открывает список | Фильтрует элементы |
| ArrowDown / ArrowUp | Открывает на первом / последнем элементе | Перемещает подсветку |
| Alt+ArrowDown | Открывает без подсветки | — |
| Enter | Передается форме | Выбирает подсвеченный элемент |
| Escape | Очищает текст | Закрывает и восстанавливает выбранную подпись |
| Tab | — | Закрывает; выбирает только при `autoSelectOnTab` |
| Space | Вводит пробел | Вводит пробел |

Фильтрация нечувствительна к диакритике и регистру. Отфильтрованные элементы остаются зарегистрированными, но ничего не рендерят, а группа без совпадений скрывается. Во время IME-композиции клавиши и фильтрация ждут завершения композиции. Сервер рендерит разметку select-only, а первый клиентский эффект переключает ее на семантику combobox.

### Popover search

Поместите `Select.Input` внутрь `Select.Popover` над списком, чтобы получить строку поиска внутри выпадающего меню. Trigger остается обычным контролом select (плейсхолдер, значение или чипы). Открытие popover фокусирует поле ввода, стрелки и Enter работают при вводе, поле всегда начинается пустым и очищается при каждом закрытии, а выбор не сдвигает его. Поле ввода владеет `role="combobox"`, пока trigger сохраняет свою подпись и значение, Backspace в поле не удаляет чипы, а при закрытии фокус возвращается на trigger. В встроенном комбобоксе нажатие в любом месте control (не на кнопке и не на поле ввода) фокусирует поле ввода и открывает список. Стилизуйте control как единый скругленный контейнер, используйте `--omniselect-anchor-width` для ширины popover и задайте полю поиска `position: sticky`; примеры показывают все это.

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

Установите `multiple`, чтобы выбирать массив значений. Список остается открытым после выбора, `Value` объединяет подписи, а также предоставляет выбранные элементы, чтобы вы могли рендерить чипы. Используется паттерн APG multiselectable listbox: `aria-multiselectable` на списке и `aria-selected` на каждом элементе.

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
| `multiple` | `boolean` | `false` | Выбор массива значений; `closeOnSelect` по умолчанию `false`. |
| `maxSelected` | `number` | — | Отключает оставшиеся элементы при достижении этого количества. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Вежливые объявления live-region о добавлении и удалении; переопределите текст для i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Открывает | Переключает подсвеченный элемент и оставляет список открытым |
| Shift+ArrowDown / Shift+ArrowUp | — | Перемещает и добавляет элемент к выбору |
| Ctrl+A / Cmd+A | — | Выбирает все видимые элементы (без `maxSelected`) |
| Backspace | Удаляет последнее значение, когда поле ввода пусто (combobox) | Удаляет последнее значение, когда поле ввода пусто (combobox) |

### Forms

Установка `name` (или `required`) добавляет визуально скрытый нативный `<select>` внутрь Root, поэтому значение участвует в отправке `<form>`, `FormData`, валидации ограничений и сбросе формы точно так же, как `NativeSelect`. Множественные значения отправляются как повторяющиеся записи.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Имя поля и id родительской `<form>`. |
| `required` | `boolean` | `false` | Блокирует отправку формы, пока ничего не выбрано; trigger получает `data-invalid` и фокус. |
| `value` in FormData | keys | — | Каждое значение отправляется как строка `itemToKey`. |

С `Select.Input` выбор очищает поле ввода и по умолчанию оставляет список открытым (`selectionBehavior="clear-input"`). Сброс формы восстанавливает `defaultValue` (в контролируемом режиме вызывает с ним `onValueChange`). Автозаполнение через скрытое поле сопоставляет ключи со значениями и игнорирует неизвестные ключи.

### Async loading

`Select.LoadMore` — это sentinel-элемент для постраничных данных. Поместите его последним внутри `Select.List`; он вызывает `onLoadMore`, когда попадает в область видимости (или когда фокус с клавиатуры достигает последнего элемента), пока список открыт, `hasMore` равен `true`, а `isLoading` равен `false`. Библиотека никогда не делает запросы сама: вы управляете запросом, состоянием страницы и дебаунсом.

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
| `onLoadMore` | `() => void` | — | Загрузить следующую страницу. Требует sentinel `[data-part="load-more"]` последним в списке. |
| `setLoadMore({ isLoading, hasMore })` | `(state) => void` | — | Сообщить состояние страницы; блокирует повторные запросы во время загрузки. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Идет загрузка страницы. |
| `data-has-more` | LoadMore | Есть еще страницы. |
| `aria-busy` | List | Идет загрузка страницы. |

Повторные запросы блокируются, пока `isLoading` равен `true`. Когда страница загружена, а sentinel все еще виден (короткая страница), следующая страница загружается без дополнительной прокрутки. Элементы добавляются без смещения подсветки, позиции прокрутки или фокуса. Список получает `aria-busy` во время загрузки, `Empty` ждет окончания загрузки, а live-region объявляет прогресс (переопределяется через `messages.loading` и `messages.loaded`). Для асинхронного поиска объедините `filter={false}` с `onInputChange` и `LoadMore`; выбранные значения сохраняют подписи через `itemToString`.

### Notes

- Элементы регистрируются, пока popover смонтирован. До его открытия у выбранного значения нет подписи: передайте `itemToString` или установите `forceMount` на `Popover`, чтобы элементы оставались зарегистрированными (это также позволяет type-ahead работать в закрытом состоянии).
- `Popover` остается смонтированным с `data-state="closed"`, пока не завершится CSS-анимация выхода, поэтому анимируйте его обычным CSS.
- Escape и клики снаружи проходят через общий стек слоев Overlay. Select внутри `Dialog` из Overlay закрывается первым по Escape. Внутри модального Dialog установите `portal={false}` (или перенесите портал в содержимое диалога), потому что модальное окно делает остальные дочерние элементы body инертными (`inert`).
- `Clear` и `Indicator` не должны находиться внутри `Trigger`, а `Item`, `Group` и `Empty` должны находиться внутри `List`; dev-сборки предупреждают о нарушениях.
- Значения — строки. Элементы находятся в разметке и перечитываются через `refresh()`; popover скрывается сразу при закрытии, поэтому у него нет анимации выхода.

## Status

Доступны `NativeSelect`, `Select` (одиночный, множественный выбор, формы), поиск combobox и асинхронная загрузка (`Select.LoadMore`). Пакет также экспортирует указанные ниже типы Overlay.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vanilla` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — правила установки и импорта для Vanilla.

## License

MIT © Zealakit
