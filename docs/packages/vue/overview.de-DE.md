# @zealakit/omniselect-vue

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless Select und Combobox für Vue. Das visuelle Styling liegt vollständig bei Ihnen.

Stylen Sie die Teile mit Ihrem eigenen CSS und `data-*`-Zustandsattributen. Omniselect liefert kein CSS, keine Icons und keine Animationen mit.

> **Note**
> Omniselect ist eine fokussierte, headless Sammlung von Primitiven für Select und Combobox auf Basis von Zealakit Overlay. Es enthält kein CSS und rendert kein gestyltes Markup, sodass Sie die volle Kontrolle über das Design behalten. Virtualisierung, erstellbare Optionen und integrierte Tag-Komponenten sind nicht implementiert.
>
> Omniselect ersetzt keine vollständige UI-Bibliothek oder ein Design-System. Nutzen Sie es, wenn Sie barrierefreie Auswahl-Primitive ohne ein großes Kit benötigen oder wenn sich das Select Ihrer aktuellen Bibliothek schwer umstylen lässt.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vue @zealakit/ui-engine
```

Peer Dependencies: `@zealakit/omniselect` und `@zealakit/ui-engine` (sowie ggf. die Framework-Peer-Dependency). Nur ESM.

## NativeSelect

Ein semantisches `<select>` mit verknüpftem Label, Objektwerten und nativem Formularverhalten. Importieren Sie es über den `/native`-Einstiegspunkt, um Overlay aus Ihrem Bundle herauszuhalten.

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
| `modelValue` (`v-model`) | `T \| null` (`T[]` with `multiple`) | — | Kontrollierter Wert. |
| `defaultValue` | same | `null` (`[]`) | Anfangswert im unkontrollierten Modus. |
| `@valueChange` | `(value) => void` | — | Wird bei jeder Benutzeränderung und beim Zurücksetzen des Formulars aufgerufen. |
| `multiple` | `boolean` | `false` | Wählt ein Array statt eines einzelnen Werts aus. |
| `itemToKey` | `(value) => string` | `String` | Ordnet einen Wert `<option value>` und dem übermittelten Formularwert zu. |
| `name`, `form`, `required`, `disabled`, `autocomplete` | native | — | Werden an das `<select>` weitergeleitet. |
| `invalid` | `boolean` | `false` | Markiert das Feld von außen als ungültig, z. B. durch einen Fehler einer Formularbibliothek: setzt `data-invalid` und `aria-invalid`. Wird bei einer Änderung nicht gelöscht. |
| default slot | `VNode[]` | — | Die Teile. Root rendert kein Element. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | keines | Hält Wert, Formular-Props und die Optionssammlung. |
| `Label` | `label` | Mit dem Control verknüpft. |
| `Control` | `select` | Das einzige fokussierbare Element. Weitere Props werden weitergeleitet. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`; das Deaktivieren deaktiviert alle zugehörigen Optionen. |
| `Indicator` | `span` | Dekorativer Slot, `aria-hidden`. |

### Placeholder

Rendern Sie eine Option mit dem Wert `null` für den leeren Zustand. Ihr Key ist `""`, und das Control erhält `data-placeholder`, solange sie ausgewählt ist.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | Deaktivierter Zustand. |
| `data-required` | Control, Label | Das Feld ist erforderlich. |
| `data-invalid` | Control | Nach dem `invalid`-Ereignis des Browsers gesetzt, bei Änderung gelöscht. |
| `data-placeholder` | Control | Ein einzelner Wert ist leer. |

## Select

Ein benutzerdefiniertes Select mit schwebendem Popover, gebaut auf Overlay. Es verwendet das WAI-ARIA-Pattern „select-only combobox“: Der Fokus bleibt auf dem Trigger und das hervorgehobene Element wird über `aria-activedescendant` angekündigt. Importieren Sie es über den `/select`-Einstiegspunkt.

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
| `modelValue` (`v-model`) | `T \| null` | — | Ausgewählter Wert. Kontrolliert, wenn definiert. |
| `defaultValue` | `T \| null` | `null` | Anfangswert im unkontrollierten Modus. |
| `@valueChange` | `(value) => void` | — | Wird aufgerufen, wenn sich der Wert ändert. |
| `open` (`v-model:open`) | `boolean` | — | Kontrollierter Öffnungszustand. |
| `defaultOpen` | `boolean` | `false` | Anfänglicher Öffnungszustand. |
| `@openChange` | `(open, reason) => void` | — | Wird mit dem neuen Zustand und einem Grund aufgerufen: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` oder `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | Ordnet einen Wert einem stabilen String-Key zu. Standard `String`. |
| `itemToString` | `(value: T) => string` | `String` | Bezeichnung für einen ausgewählten Wert, dessen Element nicht gemountet ist. |
| `disabled`, `required` | `boolean` | `false` | Blockiert das Öffnen und Auswählen. |
| `invalid` | `boolean` | `false` | Markiert das Feld von außen als ungültig, z. B. durch einen Fehler einer Formularbibliothek: setzt `data-invalid` und `aria-invalid`. Wird bei einer Änderung nicht gelöscht. |
| `closeOnSelect` | `boolean` | `true` | Nach einer Auswahl schließen. |
| `allowsEmptyCollection` | `boolean` | `true` | Bei `false` öffnet sich das Popover nicht, wenn nichts angezeigt werden kann. |
| `loop` | `boolean` | `false` | Tastaturnavigation an den Enden umbrechen. |
| `placement` | `Placement` | `"bottom-start"` | Bevorzugte Popover-Platzierung. |
| `offset` | `number` | `4` | Abstand zwischen Anker und Popover in Pixeln. |
| `matchWidth` | `boolean` | `true` | Setzt `--omniselect-anchor-width` auf dem Popover. |
| `portal` | `boolean \| Element` | `true` | `true` portaliert in `document.body`, ein Element portaliert dorthin, `false` rendert an Ort und Stelle. |
| `children` | `VNode[]` | — | Die Teile. Root rendert kein Element. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | keines | Zustand, IDs und die Optionssammlung. |
| `Label` | `span` | Barrierefreier Name, auf den der Trigger verweist. |
| `Control` | `div` | Gruppiert Trigger und Clear; das Popover verankert sich daran. |
| `Trigger` | `button` | `role="combobox"`; schaltet das Popover um und verarbeitet Tastatureingaben. |
| `Value` | `span` | Ausgewählte Bezeichnung oder Platzhalter. |
| `Clear` | `button` | Setzt die Auswahl zurück. Neben dem Trigger platzieren. |
| `Indicator` | `span` | Dekoratives Icon, `aria-hidden`. |
| `Popover` | `div` | Schwebende Fläche mit Flip und Shift, schließt per Escape und Klick außerhalb. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"`, beschriftet durch sein Label; `disabled` wird nach unten weitergegeben. |
| `Item` | `div` | `role="option"`; akzeptiert `value`, `disabled`, `textValue`. |
| `ItemIndicator` | `span` | Wird nur gerendert, solange das Element ausgewählt ist. |
| `Empty` | `div` | Wird gerendert, wenn nichts angezeigt werden kann. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | Hält das Popover im DOM (ausgeblendet), solange es geschlossen ist. |
| `Value` `placeholder` | `string` | — | Wird angezeigt, wenn nichts ausgewählt ist. |
| `Clear` `label` | `string` | `"Clear selection"` | Barrierefreier Name der Clear-Schaltfläche. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | Wert der Option; der Trigger zeigt ihren Text. Text für Value und Type-Ahead. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Öffnet beim ausgewählten, ersten oder letzten Element | Verschiebt die Hervorhebung |
| Home / End | Öffnet beim ersten / letzten Element | Springt zum ersten / letzten Element |
| PageDown / PageUp | — | Bewegt sich um zehn Elemente |
| Enter / Space | Öffnet | Wählt das hervorgehobene Element |
| Alt+ArrowUp | — | Wählt das hervorgehobene Element und schließt |
| Tab | — | Wählt das hervorgehobene Element, schließt und verschiebt den Fokus |
| Escape | — | Schließt und gibt den Fokus an den Trigger zurück |
| Druckbare Zeichen | Wählt das passende Element | Hebt das passende Element hervor |
| Backspace / Delete | Löscht die Auswahl, wenn ein `Clear` gemountet ist | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` oder `closed`. |
| `data-placeholder` | Trigger, Value | Nichts ist ausgewählt. |
| `data-highlighted` | Item | Tastatur- oder Zeiger-Hervorhebung. |
| `data-selected`, `data-state` | Item | Ausgewählt (`checked`) oder nicht. |
| `data-disabled` | Root parts, Item, Group | Deaktivierter Zustand. |
| `data-side`, `data-align` | Popover | Aufgelöste Platzierung. |
| `--omniselect-anchor-width` | Popover | Breite des Controls, für `matchWidth`. |
| `--omniselect-available-height` | Popover | Verbleibender Platz auf der Seite des Popovers. |

### Combobox

Fügen Sie `Select.Input` hinzu, um Select in eine durchsuchbare Combobox zu verwandeln (WAI-ARIA Editable Combobox mit List-Autocomplete). Das Eingabefeld übernimmt `role="combobox"` und behält den Fokus; der Trigger wird zu einem normalen Button, beschriftet durch `triggerLabel`. Elemente werden beim Tippen gefiltert.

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
| `inputValue`, `defaultInputValue` | `string` | `""` | Suchtext. Kontrolliert, wenn `inputValue` definiert ist. |
| `onInputChange` | `(text, reason) => void` | — | Grund: `input`, `select`, `clear`, `close` oder `reset`. |
| `filter` | `FilterFn \| false` | contains | Benutzerdefiniertes `(item, query) => boolean` oder `false` für externe Filterung (asynchrone Suche). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Öffnet, wenn das Eingabefeld den Fokus erhält oder beim Tippen. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Was das Eingabefeld nach einer Auswahl anzeigt. |
| `restoreOnBlur` | `boolean` | `true` | Stellt die ausgewählte Bezeichnung wieder her, wenn das Eingabefeld den Fokus verliert. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Hebt den ersten Treffer beim Tippen hervor; wählt die Hervorhebung mit Tab. |
| `triggerLabel` | `string` | `"Show options"` | Barrierefreier Name des Triggers im Combobox-Modus. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Tippen | Bearbeitet den Text und öffnet die Liste | Filtert die Elemente |
| ArrowDown / ArrowUp | Öffnet beim ersten / letzten Element | Verschiebt die Hervorhebung |
| Alt+ArrowDown | Öffnet ohne Hervorhebung | — |
| Enter | Wird dem Formular überlassen | Wählt das hervorgehobene Element |
| Escape | Löscht den Text | Schließt und stellt die ausgewählte Bezeichnung wieder her |
| Tab | — | Schließt; wählt nur mit `autoSelectOnTab` |
| Space | Tippt ein Leerzeichen | Tippt ein Leerzeichen |

Die Filterung ignoriert Diakritika sowie Groß- und Kleinschreibung. Herausgefilterte Elemente bleiben registriert, rendern aber nichts, und eine Gruppe ohne Treffer blendet sich aus. Während einer IME-Komposition warten Tasten und Filterung auf das Ende der Komposition. Der Server rendert das Select-only-Markup, und der erste Client-Effekt wechselt zur Combobox-Semantik.

### Popover search

Platzieren Sie `Select.Input` in `Select.Popover` über der Liste, um ein Suchfeld in das Dropdown einzubetten. Der Trigger bleibt ein normales Select-Control (Platzhalter, Wert oder Chips). Das Öffnen des Popovers fokussiert das Eingabefeld, Pfeiltasten und Enter funktionieren beim Tippen, das Feld startet leer und wird bei jedem Schließen geleert, und Auswahlen verschieben es nie. Das Eingabefeld besitzt `role="combobox"`, während der Trigger sein Label und seinen Wert behält, Backspace im Feld entfernt keine Chips, und der Fokus kehrt beim Schließen zum Trigger zurück. Bei der Inline-Combobox fokussiert ein Klick irgendwo auf das Control (außer auf einen Button oder das Eingabefeld) das Eingabefeld und öffnet die Liste. Stylen Sie das Control als einen abgerundeten Container, nutzen Sie `--omniselect-anchor-width` für die Popover-Breite und geben Sie dem Suchfeld `position: sticky`; die Beispiele zeigen all dies.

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

Setzen Sie `multiple`, um ein Array von Werten auszuwählen. Die Liste bleibt nach einer Auswahl offen, `Value` verbindet die Bezeichnungen, und `Value` stellt auch die ausgewählten Elemente bereit, sodass Sie Chips rendern können. Das Pattern ist APGs multiselectable Listbox: `aria-multiselectable` auf der Liste und `aria-selected` auf jedem Element.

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
| `multiple` | `boolean` | `false` | Wählt ein Array von Werten; `closeOnSelect` ist standardmäßig `false`. |
| `maxSelected` | `number` | — | Deaktiviert die übrigen Elemente, sobald diese Anzahl ausgewählt ist. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Höfliche Live-Region-Ansagen beim Hinzufügen und Entfernen; Text für i18n überschreiben. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Öffnet | Schaltet das hervorgehobene Element um und bleibt offen |
| Shift+ArrowDown / Shift+ArrowUp | — | Bewegt und fügt das Element der Auswahl hinzu |
| Ctrl+A / Cmd+A | — | Wählt alle sichtbaren Elemente (ohne `maxSelected`) |
| Backspace | Entfernt den letzten Wert, wenn das Eingabefeld leer ist (Combobox) | Entfernt den letzten Wert, wenn das Eingabefeld leer ist (Combobox) |

### Forms

Das Setzen von `name` (oder `required`) fügt ein visuell verstecktes natives `<select>` in Root ein, sodass der Wert genau wie bei `NativeSelect` an `<form>`-Übermittlung, `FormData`, Constraint-Validierung und Formular-Reset teilnimmt. Mehrere Werte werden als wiederholte Einträge übermittelt.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Feldname und ID des zugehörigen `<form>`. |
| `required` | `boolean` | `false` | Blockiert das Absenden des Formulars, solange nichts ausgewählt ist; der Trigger erhält `data-invalid` und den Fokus. |
| `value` in FormData | keys | — | Jeder Wert wird als sein `itemToKey`-String gesendet. |

Mit `Select.Input` leert eine Auswahl das Eingabefeld und lässt die Liste standardmäßig offen (`selectionBehavior="clear-input"`). Ein Formular-Reset stellt `defaultValue` wieder her (kontrolliert: ruft `onValueChange` damit auf). Autofill über das versteckte Feld ordnet Keys wieder Werten zu und ignoriert unbekannte Keys.

### Async loading

`Select.LoadMore` ist ein Sentinel für paginierte Daten. Platzieren Sie ihn als letztes Element in `Select.List`; er ruft `onLoadMore` auf, wenn er in den sichtbaren Bereich scrollt (oder wenn die Tastatur das letzte Element erreicht), während die Liste offen ist, `hasMore` `true` ist und `isLoading` `false` ist. Die Bibliothek lädt niemals selbst: Sie verwalten Request, Seitenstatus und Debouncing.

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
| `isLoading` | `boolean` | **required** | Eine Seite wird geladen. |
| `hasMore` | `boolean` | **required** | Es gibt weitere Seiten. |
| `onLoadMore` | `() => void` | **required** | Nächste Seite laden. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | Vorlade-Abstand um den Scroll-Container. |
| `...div props` | — | — | Werden an den Sentinel weitergeleitet, der `aria-hidden` ist. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Eine Seite wird geladen. |
| `data-has-more` | LoadMore | Es gibt weitere Seiten. |
| `aria-busy` | List | Eine Seite wird geladen. |

Doppelte Requests werden blockiert, solange `isLoading` `true` ist. Wenn eine Seite fertig geladen ist und der Sentinel noch sichtbar ist (kurze Seite), lädt die nächste Seite ohne weiteres Scrollen. Elemente werden angehängt, ohne Hervorhebung, Scroll-Position oder Fokus zu verschieben. Die Liste erhält während des Ladens `aria-busy`, `Empty` wartet bis zum Ende des Ladens, und eine Live-Region kündigt den Fortschritt an (überschreibbar mit `messages.loading` und `messages.loaded`). Für asynchrone Suche kombinieren Sie `filter={false}` mit `onInputChange` und `LoadMore`; ausgewählte Werte behalten ihre Bezeichnungen über `itemToString`.

### Notes

- Elemente werden registriert, solange das Popover gemountet ist. Bis es geöffnet wird, hat ein ausgewählter Wert keine Bezeichnung: übergeben Sie `itemToString` oder setzen Sie `forceMount` auf `Popover`, um die Elemente registriert zu halten (dadurch funktioniert auch Type-Ahead im geschlossenen Zustand).
- `Popover` bleibt mit `data-state="closed"` gemountet, bis seine CSS-Exit-Animation endet; animieren Sie daher mit reinem CSS.
- Escape und Klicks außerhalb laufen über den gemeinsamen Layer-Stack von Overlay. Ein Select in einem Overlay-`Dialog` schließt bei Escape zuerst. In einem modalen Dialog setzen Sie `portal={false}` (oder portalieren in den Dialog-Inhalt), da ein Modal andere Body-Kinder inert macht.
- `Clear` und `Indicator` dürfen nicht innerhalb von `Trigger` liegen, und `Item`, `Group` sowie `Empty` müssen innerhalb von `List` liegen; Entwicklungs-Builds warnen andernfalls.

## Status

`NativeSelect`, `Select` (Einzel-, Mehrfachauswahl, Formulare), Combobox-Suche und asynchrones Laden (`Select.LoadMore`) sind verfügbar. Das Paket exportiert außerdem die unten stehenden Overlay-Typen.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vue` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — Installations- und Importregeln für Vue.

## License

MIT © Zealakit
