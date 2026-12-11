# @zealakit/omniselect-vue

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless-компоненты Select и Combobox для Vue. Визуальное оформление остаётся за вами.

Стилизуйте части с помощью собственного CSS и атрибутов состояния `data-*`. Omniselect не поставляет CSS, иконки или анимации.

> **Note**
> Omniselect — это сфокусированный набор headless-примитивов для Select и Combobox на базе Zealakit Overlay. Он не включает CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. Виртуализация, создаваемые пользователем опции и встроенные компоненты тегов не реализованы.
>
> Omniselect не заменяет полноценную UI-библиотеку или дизайн-систему. Используйте его, когда нужны доступные примитивы выбора без подключения крупного набора компонентов или когда select в текущей библиотеке сложно перестилизовать.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vue @zealakit/ui-engine
```

Peer-зависимости: `@zealakit/omniselect` и `@zealakit/ui-engine` (а также peer-зависимость фреймворка, если применимо). Только ESM.

## NativeSelect

Семантический `<select>` со связанным label, объектными значениями и нативным поведением формы. Импортируйте его из точки входа `/native`, чтобы не включать Overlay в ваш бандл.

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
| `modelValue` (`v-model`) | `T \| null` (`T[]` with `multiple`) | — | Управляемое значение. |
| `defaultValue` | same | `null` (`[]`) | Начальное значение в неуправляемом режиме. |
| `@valueChange` | `(value) => void` | — | Вызывается при каждом изменении пользователем и при сбросе формы. |
| `multiple` | `boolean` | `false` | Выбирает массив вместо одного значения. |
| `itemToKey` | `(value) => string` | `String` | Преобразует значение в `<option value>` и в отправляемое значение формы. |
| `name`, `form`, `required`, `disabled`, `autocomplete` | native | — | Передаются в `<select>`. |
| `invalid` | `boolean` | `false` | Помечает поле как невалидное извне, например при ошибке библиотеки форм: устанавливает `data-invalid` и `aria-invalid`. Не сбрасывается при изменении. |
| default slot | `VNode[]` | — | Части компонента. Root не рендерит элемент. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | нет | Хранит значение, свойства формы и коллекцию опций. |
| `Label` | `label` | Связан с элементом управления. |
| `Control` | `select` | Единственный фокусируемый элемент. Остальные пропсы передаются напрямую. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`; отключение группы отключает все её опции. |
| `Indicator` | `span` | Декоративный слот, `aria-hidden`. |

### Placeholder

Отрендерите опцию со значением `null` для пустого состояния. Её ключ — `""`, а элемент управления получает `data-placeholder`, пока она выбрана.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | Отключённое состояние. |
| `data-required` | Control, Label | Поле обязательно. |
| `data-invalid` | Control | Устанавливается после события `invalid` браузера, сбрасывается при изменении. |
| `data-placeholder` | Control | Одиночное значение пусто. |

## Select

Кастомный select с плавающим popover на базе Overlay. Использует паттерн WAI-ARIA select-only combobox: фокус остаётся на триггере, а подсвеченный элемент объявляется через `aria-activedescendant`. Импортируйте из точки входа `/select`.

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
| `modelValue` (`v-model`) | `T \| null` | — | Выбранное значение. Управляемое, если задано. |
| `defaultValue` | `T \| null` | `null` | Начальное значение в неуправляемом режиме. |
| `@valueChange` | `(value) => void` | — | Вызывается при изменении значения. |
| `open` (`v-model:open`) | `boolean` | — | Управляемое состояние открытия. |
| `defaultOpen` | `boolean` | `false` | Начальное состояние открытия. |
| `@openChange` | `(open, reason) => void` | — | Вызывается с новым состоянием и причиной: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` или `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | Преобразует значение в стабильный строковый ключ. По умолчанию `String`. |
| `itemToString` | `(value: T) => string` | `String` | Метка для выбранного значения, чей элемент не смонтирован. |
| `disabled`, `required` | `boolean` | `false` | Блокирует открытие и выбор. |
| `invalid` | `boolean` | `false` | Помечает поле как невалидное извне, например при ошибке библиотеки форм: устанавливает `data-invalid` и `aria-invalid`. Не сбрасывается при изменении. |
| `closeOnSelect` | `boolean` | `true` | Закрывать после выбора. |
| `allowsEmptyCollection` | `boolean` | `true` | При `false` popover не открывается, если нечего показать. |
| `loop` | `boolean` | `false` | Зацикливать клавиатурную навигацию на краях списка. |
| `placement` | `Placement` | `"bottom-start"` | Предпочтительное расположение popover. |
| `offset` | `number` | `4` | Отступ между якорем и popover в пикселях. |
| `matchWidth` | `boolean` | `true` | Устанавливает `--omniselect-anchor-width` на popover. |
| `portal` | `boolean \| Element` | `true` | `true` переносит в `document.body`, элемент переносит в него, `false` рендерит на месте. |
| `children` | `VNode[]` | — | Части компонента. Root не рендерит элемент. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | нет | Состояние, id и коллекция опций. |
| `Label` | `span` | Доступное имя, на которое ссылается триггер. |
| `Control` | `div` | Группирует триггер и очистку; к нему привязывается popover. |
| `Trigger` | `button` | `role="combobox"`; переключает popover и обрабатывает клавиатуру. |
| `Value` | `span` | Выбранная метка или placeholder. |
| `Clear` | `button` | Сбрасывает выбор. Размещайте рядом с триггером. |
| `Indicator` | `span` | Декоративная иконка, `aria-hidden`. |
| `Popover` | `div` | Плавающая поверхность с flip и shift, закрывается по Escape и клику снаружи. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"` с подписью от его label; `disabled` наследуется. |
| `Item` | `div` | `role="option"`; принимает `value`, `disabled`, `textValue`. |
| `ItemIndicator` | `span` | Рендерится только пока элемент выбран. |
| `Empty` | `div` | Рендерится, когда нечего показать. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | Оставлять popover в DOM (скрытым), когда он закрыт. |
| `Value` `placeholder` | `string` | — | Показывается, когда ничего не выбрано. |
| `Clear` `label` | `string` | `"Clear selection"` | Доступное имя кнопки Clear. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | Значение опции; триггер показывает её текст. Текст для Value и быстрого набора (type-ahead). |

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
| `data-highlighted` | Item | Подсветка клавиатурой или указателем. |
| `data-selected`, `data-state` | Item | Выбран (`checked`) или нет. |
| `data-disabled` | Root parts, Item, Group | Отключённое состояние. |
| `data-side`, `data-align` | Popover | Итоговое расположение. |
| `--omniselect-anchor-width` | Popover | Ширина control для `matchWidth`. |
| `--omniselect-available-height` | Popover | Оставшееся место со стороны popover. |

### Combobox

Добавьте `Select.Input`, чтобы превратить Select в комбобокс с поиском (паттерн WAI-ARIA editable combobox с автодополнением списка). Поле ввода получает `role="combobox"` и удерживает фокус; триггер становится обычной кнопкой с меткой `triggerLabel`. Элементы фильтруются по мере ввода.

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
| `inputValue`, `defaultInputValue` | `string` | `""` | Текст поиска. Управляемый, если задан `inputValue`. |
| `onInputChange` | `(text, reason) => void` | — | Причина: `input`, `select`, `clear`, `close` или `reset`. |
| `filter` | `FilterFn \| false` | contains | Пользовательская `(item, query) => boolean` или `false` для внешней фильтрации (асинхронный поиск). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Открывать при фокусе на поле ввода или при вводе. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Что показывает поле ввода после выбора. |
| `restoreOnBlur` | `boolean` | `true` | Возвращать выбранную метку при потере фокуса. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Подсвечивать первое совпадение при вводе; выбирать подсвеченное по Tab. |
| `triggerLabel` | `string` | `"Show options"` | Доступное имя триггера в режиме комбобокса. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Ввод текста | Редактирует текст и открывает список | Фильтрует элементы |
| ArrowDown / ArrowUp | Открывает на первом / последнем элементе | Перемещает подсветку |
| Alt+ArrowDown | Открывает без подсветки | — |
| Enter | Передаётся форме | Выбирает подсвеченный элемент |
| Escape | Очищает текст | Закрывает и восстанавливает выбранную метку |
| Tab | — | Закрывает; выбирает только с `autoSelectOnTab` |
| Space | Вводит пробел | Вводит пробел |

Фильтрация нечувствительна к диакритике и регистру. Отфильтрованные элементы остаются зарегистрированными, но ничего не рендерят, а группа без совпадений скрывается. Во время IME-композиции клавиши и фильтрация ждут её завершения. Сервер рендерит разметку select-only, а первый клиентский эффект переключает семантику на комбобокс.

### Popover search

Поместите `Select.Input` внутрь `Select.Popover` над списком, чтобы встроить строку поиска в выпадающее меню. Триггер остаётся обычным контролом select (placeholder, значение или чипы). Открытие popover фокусирует поле ввода, стрелки и Enter работают во время ввода, поле начинается пустым и очищается при каждом закрытии, а выбор не сдвигает его. Поле ввода владеет `role="combobox"`, пока триггер сохраняет свою метку и значение, Backspace в поле не удаляет чипы, а при закрытии фокус возвращается на триггер. В строчном комбобоксе нажатие в любом месте control (кроме кнопки или поля ввода) фокусирует поле и открывает список. Стилизуйте control как единый скруглённый контейнер, используйте `--omniselect-anchor-width` для ширины popover и задайте полю поиска `position: sticky`; всё это показано в примерах.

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

Установите `multiple`, чтобы выбирать массив значений. Список остаётся открытым после выбора, `Value` объединяет метки, а также предоставляет выбранные элементы для рендеринга чипов. Паттерн соответствует multiselectable listbox из APG: `aria-multiselectable` на списке и `aria-selected` на каждом элементе.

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
| `multiple` | `boolean` | `false` | Выбирать массив значений; `closeOnSelect` по умолчанию `false`. |
| `maxSelected` | `number` | — | Отключать оставшиеся элементы, когда выбрано указанное количество. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Вежливые объявления live-region о добавлении и удалении; переопределите текст для i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Открывает | Переключает подсвеченный элемент и оставляет список открытым |
| Shift+ArrowDown / Shift+ArrowUp | — | Перемещается и добавляет элемент к выбору |
| Ctrl+A / Cmd+A | — | Выбирает все видимые элементы (без `maxSelected`) |
| Backspace | Удаляет последнее значение, когда поле ввода пусто (combobox) | Удаляет последнее значение, когда поле ввода пусто (combobox) |

### Forms

Задание `name` (или `required`) добавляет визуально скрытый нативный `<select>` внутрь Root, поэтому значение участвует в отправке `<form>`, `FormData`, валидации ограничений и сбросе формы точно так же, как `NativeSelect`. Множественные значения отправляются как повторяющиеся записи.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Имя поля и id родительской `<form>`. |
| `required` | `boolean` | `false` | Блокирует отправку формы, пока ничего не выбрано; триггер получает `data-invalid` и фокус. |
| `value` in FormData | keys | — | Каждое значение отправляется как строка `itemToKey`. |

С `Select.Input` выбор очищает поле ввода и по умолчанию оставляет список открытым (`selectionBehavior="clear-input"`). Сброс формы восстанавливает `defaultValue` (в управляемом режиме вызывает `onValueChange` с этим значением). Автозаполнение через скрытое поле сопоставляет ключи со значениями и игнорирует неизвестные ключи.

### Async loading

`Select.LoadMore` — это sentinel-элемент для постраничных данных. Поместите его последним внутри `Select.List`; он вызывает `onLoadMore`, когда попадает в область видимости (или когда клавиатура доходит до последнего элемента), пока список открыт, `hasMore` равен `true`, а `isLoading` равен `false`. Библиотека никогда не делает запросы сама: вы управляете запросом, состоянием страниц и debounce.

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
| `isLoading` | `boolean` | **required** | Идёт загрузка страницы. |
| `hasMore` | `boolean` | **required** | Есть ещё страницы. |
| `onLoadMore` | `() => void` | **required** | Загрузить следующую страницу. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | Дистанция предзагрузки вокруг контейнера прокрутки. |
| `...div props` | — | — | Передаются sentinel-элементу, который имеет `aria-hidden`. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Идёт загрузка страницы. |
| `data-has-more` | LoadMore | Есть ещё страницы. |
| `aria-busy` | List | Идёт загрузка страницы. |

Повторные запросы блокируются, пока `isLoading` равен `true`. Когда страница загружена, а sentinel всё ещё виден (короткая страница), следующая страница загружается без дополнительной прокрутки. Элементы добавляются без смещения подсветки, позиции прокрутки или фокуса. Во время загрузки список получает `aria-busy`, `Empty` ждёт окончания загрузки, а live-region объявляет прогресс (переопределяется через `messages.loading` и `messages.loaded`). Для асинхронного поиска сочетайте `filter={false}` с `onInputChange` и `LoadMore`; выбранные значения сохраняют метки через `itemToString`.

### Notes

- Элементы регистрируются, пока popover смонтирован. До открытия у выбранного значения нет метки: передайте `itemToString` или задайте `forceMount` на `Popover`, чтобы элементы оставались зарегистрированными (это также позволяет type-ahead работать в закрытом состоянии).
- `Popover` остаётся смонтированным с `data-state="closed"` до завершения CSS-анимации выхода, поэтому анимируйте его обычным CSS.
- Escape и нажатия снаружи проходят через общий стек слоёв Overlay. Select внутри `Dialog` из Overlay закрывается первым по Escape. Внутри модального Dialog задайте `portal={false}` (или перенесите портал внутрь содержимого диалога), так как модальное окно делает остальные дочерние элементы body инертными.
- `Clear` и `Indicator` не должны находиться внутри `Trigger`, а `Item`, `Group` и `Empty` должны находиться внутри `List`; в dev-сборках при нарушении выводится предупреждение.

## Status

Доступны `NativeSelect`, `Select` (одиночный, множественный, формы), поиск combobox и асинхронная загрузка (`Select.LoadMore`). Пакет также экспортирует указанные ниже типы Overlay.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vue` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — правила установки и импорта для Vue.

## License

MIT © Zealakit
