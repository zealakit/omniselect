# @zealakit/omniselect-svelte

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless-компоненты Select и Combobox для Svelte. Визуальное оформление полностью на вашей стороне.

Стилизуйте части с помощью собственного CSS и атрибутов состояния `data-*`. Omniselect не поставляет CSS, иконок или анимаций.

> **Note**
> Omniselect — это сфокусированный набор headless-примитивов для Select и Combobox, построенный на Zealakit Overlay. Он не поставляет CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. Виртуализация, создаваемые пользователем опции и встроенные компоненты тегов не реализованы.
>
> Omniselect не является заменой полноценной UI-библиотеки или дизайн-системы. Используйте его, когда вам нужны доступные примитивы выбора без подключения большого набора компонентов, или когда select в вашей текущей библиотеке сложно перестилизовать.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-svelte @zealakit/ui-engine
```

Peer-зависимости: `@zealakit/omniselect` и `@zealakit/ui-engine` (плюс peer-зависимость фреймворка, если применимо). Только ESM.

## NativeSelect

Семантический `<select>` со связанной меткой, объектными значениями и нативным поведением форм. Импортируйте его из точки входа `/native`, чтобы не включать Overlay в ваш бандл.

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
| `value` (`bind:value`) | `T \| null` (`T[]` with `multiple`) | — | Управляемое значение. |
| `defaultValue` | same | `null` (`[]`) | Начальное значение в неуправляемом режиме. |
| `onValueChange` | `(value) => void` | — | Вызывается при каждом изменении пользователем и при сбросе формы. |
| `multiple` | `boolean` | `false` | Позволяет выбрать массив значений вместо одного. |
| `itemToKey` | `(value: T) => string` | `String` | Преобразует значение в `<option value>` и в отправляемое значение формы. |
| `name`, `form`, `required`, `disabled`, `autocomplete` | native | — | Передаются напрямую в `<select>`. |
| `invalid` | `boolean` | `false` | Помечает поле как невалидное извне (например, ошибка из библиотеки форм): устанавливает `data-invalid` и `aria-invalid`. Не сбрасывается при изменении значения. |
| `children` | `Snippet` | — | Дочерние части. Root не рендерит DOM-элемент. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | none | Хранит значение, свойства формы и коллекцию опций. |
| `Label` | `label` | Связан с элементом управления. |
| `Control` | `select` | Единственный фокусируемый элемент. Остальные пропсы передаются напрямую. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`; отключение группы отключает все её опции. |
| `Indicator` | `span` | Декоративный слот с `aria-hidden`. |

### Placeholder

Отрендерите опцию со значением `null` для пустого состояния. Её ключ — `""`, а элемент управления получает `data-placeholder`, пока она выбрана.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | Отключённое состояние. |
| `data-required` | Control, Label | Поле обязательно для заполнения. |
| `data-invalid` | Control | Устанавливается после события браузера `invalid`, сбрасывается при изменении. |
| `data-placeholder` | Control | Одиночное значение пусто. |

## Select

Кастомный select с плавающим popover на базе Overlay. Использует паттерн WAI-ARIA select-only combobox: фокус остаётся на триггере, а подсвеченный элемент объявляется через `aria-activedescendant`. Импортируйте из точки входа `/select`.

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
| `value` (`bind:value`) | `T \| null` | — | Выбранное значение. Управляемый режим, если задано. |
| `defaultValue` | `T \| null` | `null` | Начальное значение в неуправляемом режиме. |
| `onValueChange` | `(value: T \| null) => void` | — | Вызывается при изменении значения. |
| `open` (`bind:open`) | `boolean` | — | Управляемое состояние открытия. |
| `defaultOpen` | `boolean` | `false` | Начальное состояние открытия. |
| `onOpenChange` | `(open, reason) => void` | — | Вызывается с новым состоянием и причиной: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` или `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | Преобразует значение в стабильный строковый ключ. По умолчанию `String`. |
| `itemToString` | `(value: T) => string` | `String` | Метка для выбранного значения, если его элемент ещё не смонтирован. |
| `disabled`, `required` | `boolean` | `false` | Блокирует открытие и выбор. |
| `invalid` | `boolean` | `false` | Помечает поле как невалидное извне (например, ошибка из библиотеки форм): устанавливает `data-invalid` и `aria-invalid`. Не сбрасывается при изменении. |
| `closeOnSelect` | `boolean` | `true` | Закрывать после выбора. |
| `allowsEmptyCollection` | `boolean` | `true` | При `false` popover не открывается, если нечего показывать. |
| `loop` | `boolean` | `false` | Зацикливать навигацию с клавиатуры на концах списка. |
| `placement` | `Placement` | `"bottom-start"` | Предпочтительное расположение popover. |
| `offset` | `number` | `4` | Отступ между якорем и popover в пикселях. |
| `matchWidth` | `boolean` | `true` | Устанавливает `--omniselect-anchor-width` на popover. |
| `portal` | `boolean \| Element` | `true` | `true` переносит в `document.body`, элемент переносит в него, `false` рендерит на месте. |
| `children` | `Snippet` | — | Дочерние части. Root не рендерит DOM-элемент. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | none | Состояние, идентификаторы и коллекция опций. |
| `Label` | `span` | Доступное имя, на которое ссылается триггер. |
| `Control` | `div` | Группирует триггер и кнопку очистки; к нему привязывается popover. |
| `Trigger` | `button` | `role="combobox"`; переключает popover и обрабатывает клавиатуру. |
| `Value` | `span` | Выбранная метка или placeholder. |
| `Clear` | `button` | Сбрасывает выбор. Размещайте рядом с триггером. |
| `Indicator` | `span` | Декоративная иконка с `aria-hidden`. |
| `Popover` | `div` | Плавающая поверхность с flip и shift, закрывается по Escape и клику снаружи. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"`, связанный со своей меткой; `disabled` каскадируется. |
| `Item` | `div` | `role="option"`; принимает `value`, `disabled`, `textValue`. |
| `ItemIndicator` | `span` | Рендерится только когда его элемент выбран. |
| `Empty` | `div` | Рендерится, когда нечего показывать. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | Сохранять popover в DOM (скрытым) в закрытом состоянии. |
| `Value` `placeholder` | `string` | — | Отображается, когда ничего не выбрано. |
| `Clear` `label` | `string` | `"Clear selection"` | Доступное имя кнопки очистки. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | Значение опции; триггер показывает её текст. Текст используется для Value и быстрого поиска (type-ahead). |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Открывает на выбранном, первом или последнем элементе | Перемещает подсветку |
| Home / End | Открывает на первом / последнем элементе | Переходит к первому / последнему элементу |
| PageDown / PageUp | — | Перемещает на десять элементов |
| Enter / Space | Открывает | Выбирает подсвеченный элемент |
| Alt+ArrowUp | — | Выбирает подсвеченный элемент и закрывает |
| Tab | — | Выбирает подсвеченный элемент, закрывает и переводит фокус дальше |
| Escape | — | Закрывает и возвращает фокус на триггер |
| Печатные символы | Выбирает подходящий элемент | Подсвечивает подходящий элемент |
| Backspace / Delete | Очищает, если смонтирован `Clear` | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` или `closed`. |
| `data-placeholder` | Trigger, Value | Ничего не выбрано. |
| `data-highlighted` | Item | Подсветка с клавиатуры или указателя. |
| `data-selected`, `data-state` | Item | Выбран (`checked`) или нет. |
| `data-disabled` | Части Root, Item, Group | Отключённое состояние. |
| `data-side`, `data-align` | Popover | Итоговое расположение. |
| `--omniselect-anchor-width` | Popover | Ширина контрола для `matchWidth`. |
| `--omniselect-available-height` | Popover | Доступное пространство со стороны popover. |

### Combobox

Добавьте `Select.Input`, чтобы превратить Select в комбобокс с поиском (паттерн WAI-ARIA editable combobox with list autocomplete). Поле ввода получает `role="combobox"` и удерживает фокус; триггер становится обычной кнопкой с меткой `triggerLabel`. Элементы фильтруются по мере ввода.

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
| `inputValue`, `defaultInputValue` | `string` | `""` | Текст поиска. Управляемый режим, если задан `inputValue`. |
| `onInputChange` | `(text, reason) => void` | — | Причина: `input`, `select`, `clear`, `close` или `reset`. |
| `filter` | `FilterFn \| false` | contains | Пользовательская функция `(item, query) => boolean` или `false` для внешней фильтрации (асинхронный поиск). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Открывать при фокусе на поле ввода или при вводе текста. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Что показывает поле ввода после выбора. |
| `restoreOnBlur` | `boolean` | `true` | Возвращать выбранную метку при потере фокуса полем ввода. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Подсвечивать первое совпадение при вводе; выбирать подсвеченное по Tab. |
| `triggerLabel` | `string` | `"Show options"` | Доступное имя триггера в режиме combobox. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Ввод текста | Редактирует текст и открывает список | Фильтрует элементы |
| ArrowDown / ArrowUp | Открывает на первом / последнем элементе | Перемещает подсветку |
| Alt+ArrowDown | Открывает без подсветки | — |
| Enter | Передаётся форме | Выбирает подсвеченный элемент |
| Escape | Очищает текст | Закрывает и восстанавливает выбранную метку |
| Tab | — | Закрывает; выбирает только при `autoSelectOnTab` |
| Space | Вводит пробел | Вводит пробел |

Фильтрация нечувствительна к диакритике и регистру. Отфильтрованные элементы остаются зарегистрированными, но ничего не рендерят, а группа без совпадений скрывается сама. Во время IME-композиции клавиши и фильтрация ждут её завершения. Сервер рендерит разметку select-only, а первый клиентский эффект переключает её в семантику combobox.

### Popover search

Поместите `Select.Input` внутрь `Select.Popover` над списком, чтобы встроить поле поиска в выпадающий список. Триггер остаётся обычным элементом select (placeholder, значение или чипы). Открытие popover фокусирует поле ввода, стрелки и Enter работают во время набора, поле всегда начинается пустым и очищается при каждом закрытии, а выбор не сдвигает его. Поле ввода владеет `role="combobox"`, триггер сохраняет свою метку и значение, Backspace в поле не удаляет чипы, а фокус возвращается на триггер при закрытии. Во встроенном combobox нажатие в любом месте контрола (не на кнопке или поле ввода) фокусирует поле ввода и открывает список. Стилизуйте контрол как единый скруглённый контейнер, используйте `--omniselect-anchor-width` для ширины popover и задайте полю поиска `position: sticky` — примеры показывают всё это.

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

Установите `multiple`, чтобы выбирать массив значений. Список остаётся открытым после выбора, `Value` объединяет метки, а также предоставляет выбранные элементы для рендеринга чипов. Используется паттерн APG multiselectable listbox: `aria-multiselectable` на списке и `aria-selected` на каждом элементе.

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
| `multiple` | `boolean` | `false` | Выбор массива значений; `closeOnSelect` по умолчанию `false`. |
| `maxSelected` | `number` | — | Отключает оставшиеся элементы, когда выбрано указанное количество. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Вежливые объявления live-region о добавлении и удалении; переопределите текст для i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Открывает | Переключает подсвеченный элемент и остаётся открытым |
| Shift+ArrowDown / Shift+ArrowUp | — | Перемещает и добавляет элемент в выбор |
| Ctrl+A / Cmd+A | — | Выбирает все видимые элементы (без `maxSelected`) |
| Backspace | Удаляет последнее значение, если поле ввода пусто (combobox) | Удаляет последнее значение, если поле ввода пусто (combobox) |

### Forms

Задание `name` (или `required`) добавляет визуально скрытый нативный `<select>` внутрь Root, поэтому значение участвует в отправке `<form>`, `FormData`, валидации ограничений и сбросе формы точно так же, как `NativeSelect`. Множественные значения отправляются как повторяющиеся записи.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Имя поля и id родительской `<form>`. |
| `required` | `boolean` | `false` | Блокирует отправку формы, пока ничего не выбрано; триггер получает `data-invalid` и фокус. |
| `value` in FormData | keys | — | Каждое значение отправляется как строка `itemToKey`. |

С `Select.Input` выбор по умолчанию очищает поле ввода и оставляет список открытым (`selectionBehavior="clear-input"`). Сброс формы восстанавливает `defaultValue` (в управляемом режиме вызывает `onValueChange` с ним). Автозаполнение через скрытое поле сопоставляет ключи обратно со значениями и игнорирует неизвестные ключи.

### Async loading

`Select.LoadMore` — это sentinel-элемент для постраничной загрузки данных. Поместите его последним внутри `Select.List`; он вызывает `onLoadMore`, когда попадает в область видимости при прокрутке (или когда клавиатура доходит до последнего элемента), пока список открыт, `hasMore` равен `true`, а `isLoading` равен `false`. Библиотека никогда не выполняет запросы сама: вы управляете запросом, состоянием страниц и debounce.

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
| `isLoading` | `boolean` | **required** | Загружается страница данных. |
| `hasMore` | `boolean` | **required** | Есть ещё страницы. |
| `onLoadMore` | `() => void` | **required** | Загрузить следующую страницу. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | Дистанция предзагрузки вокруг контейнера прокрутки. |
| `...div props` | — | — | Передаются в sentinel-элемент, который имеет `aria-hidden`. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Страница загружается. |
| `data-has-more` | LoadMore | Есть ещё страницы. |
| `aria-busy` | List | Страница загружается. |

Повторные запросы блокируются, пока `isLoading` равен `true`. Когда страница загрузилась, а sentinel всё ещё видим (короткая страница), следующая страница загружается без дополнительной прокрутки. Элементы добавляются без смещения подсветки, позиции прокрутки или фокуса. Список получает `aria-busy` во время загрузки, `Empty` ждёт завершения загрузки, а live-region объявляет прогресс (переопределяется через `messages.loading` и `messages.loaded`). Для асинхронного поиска объедините `filter={false}` с `onInputChange` и `LoadMore`; выбранные значения сохраняют свои метки через `itemToString`.

### Notes

- Элементы регистрируются, пока popover смонтирован. До открытия выбранное значение не имеет метки: передайте `itemToString` или задайте `forceMount` на `Popover`, чтобы элементы оставались зарегистрированными (это также позволяет type-ahead работать в закрытом состоянии).
- `Popover` остаётся смонтированным с `data-state="closed"` до завершения CSS-анимации выхода, поэтому анимируйте его обычным CSS.
- Нажатия Escape и клики снаружи проходят через общий стек слоёв Overlay. Select внутри `Dialog` из Overlay закрывается первым по Escape. Внутри модального Dialog задайте `portal={false}` (или перенесите портал в содержимое диалога), так как модальное окно делает остальные дочерние элементы body инертными.
- `Clear` и `Indicator` не должны находиться внутри `Trigger`, а `Item`, `Group` и `Empty` должны находиться внутри `List`; в dev-сборках при нарушении выводится предупреждение.

## Status

Доступны `NativeSelect`, `Select` (одиночный и множественный выбор, формы), поиск combobox и асинхронная загрузка (`Select.LoadMore`). Пакет также экспортирует указанные ниже типы Overlay.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-svelte` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — правила установки и импорта для Svelte.

## License

MIT © Zealakit
