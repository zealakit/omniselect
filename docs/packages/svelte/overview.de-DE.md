# @zealakit/omniselect-svelte

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless Select und Combobox für Svelte. Das visuelle Styling liegt vollständig bei dir.

Style die einzelnen Parts mit deinem eigenen CSS und den `data-*`-Zustandsattributen. Omniselect liefert kein CSS, keine Icons und keine Animationen mit.

> **Note**
> Omniselect ist ein fokussiertes, headless Set aus Primitiven für Select und Combobox, aufgebaut auf Zealakit Overlay. Es enthält kein CSS und rendert kein gestyltes Markup, sodass du die volle Kontrolle über das Erscheinungsbild behältst. Virtualisierung, erstellbare Optionen und integrierte Tag-Komponenten sind nicht implementiert.
>
> Omniselect ist kein Ersatz für eine vollständige UI-Bibliothek oder ein Design-System. Nutze es, wenn du barrierefreie Auswahl-Primitive ohne ein großes UI-Kit benötigst oder wenn sich das Select deiner aktuellen Bibliothek schwer neu stylen lässt.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-svelte @zealakit/ui-engine
```

Peer-Abhängigkeiten: `@zealakit/omniselect` und `@zealakit/ui-engine` (sowie ggf. die Framework-Peer-Abhängigkeit). Nur ESM.

## NativeSelect

Ein semantisches `<select>` mit verknüpftem Label, Objektwerten und nativem Formularverhalten. Importiere es über den `/native`-Einstiegspunkt, um Overlay aus deinem Bundle herauszuhalten.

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
| `value` (`bind:value`) | `T \| null` (`T[]` with `multiple`) | — | Kontrollierter Wert. |
| `defaultValue` | same | `null` (`[]`) | Anfangswert im unkontrollierten Modus. |
| `onValueChange` | `(value) => void` | — | Wird bei jeder Benutzeränderung und beim Zurücksetzen des Formulars aufgerufen. |
| `multiple` | `boolean` | `false` | Wählt ein Array statt eines einzelnen Werts aus. |
| `itemToKey` | `(value: T) => string` | `String` | Bildet einen Wert auf `<option value>` und auf den übermittelten Formularwert ab. |
| `name`, `form`, `required`, `disabled`, `autocomplete` | native | — | Werden an das `<select>` weitergeleitet. |
| `invalid` | `boolean` | `false` | Markiert das Feld von außen als ungültig, z. B. durch einen Fehler einer Formularbibliothek: setzt `data-invalid` und `aria-invalid`. Wird bei einer Änderung nicht zurückgesetzt. |
| `children` | `Snippet` | — | Die Parts. Root rendert kein Element. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | none | Verwaltet Wert, Formular-Props und die Optionssammlung. |
| `Label` | `label` | Mit dem Control verknüpft. |
| `Control` | `select` | Das einzige fokussierbare Element. Weitere Props werden weitergeleitet. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`; das Deaktivieren deaktiviert auch die enthaltenen Optionen. |
| `Indicator` | `span` | Dekorativer Slot, `aria-hidden`. |

### Placeholder

Rendere eine Option mit dem Wert `null` für den leeren Zustand. Ihr Schlüssel ist `""`, und das Control erhält `data-placeholder`, solange sie ausgewählt ist.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | Deaktivierter Zustand. |
| `data-required` | Control, Label | Das Feld ist erforderlich. |
| `data-invalid` | Control | Wird nach dem Browser-Event `invalid` gesetzt und bei Änderung entfernt. |
| `data-placeholder` | Control | Ein einzelner Wert ist leer. |

## Select

Ein benutzerdefiniertes Select mit schwebendem Popover, aufgebaut auf Overlay. Es nutzt das WAI-ARIA-Pattern für eine Select-only-Combobox: Der Fokus bleibt auf dem Trigger und das hervorgehobene Element wird über `aria-activedescendant` angekündigt. Importiere es über den `/select`-Einstiegspunkt.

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
| `value` (`bind:value`) | `T \| null` | — | Ausgewählter Wert. Kontrolliert, wenn definiert. |
| `defaultValue` | `T \| null` | `null` | Anfangswert im unkontrollierten Modus. |
| `onValueChange` | `(value: T \| null) => void` | — | Wird aufgerufen, wenn sich der Wert ändert. |
| `open` (`bind:open`) | `boolean` | — | Kontrollierter Öffnungszustand. |
| `defaultOpen` | `boolean` | `false` | Anfänglicher Öffnungszustand. |
| `onOpenChange` | `(open, reason) => void` | — | Wird mit dem neuen Zustand und einem Grund aufgerufen: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` oder `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | Bildet einen Wert auf einen stabilen String-Schlüssel ab. Standard ist `String`. |
| `itemToString` | `(value: T) => string` | `String` | Label für einen ausgewählten Wert, dessen Item nicht gemountet ist. |
| `disabled`, `required` | `boolean` | `false` | Blockiert das Öffnen und Auswählen. |
| `invalid` | `boolean` | `false` | Markiert das Feld von außen als ungültig, z. B. durch einen Fehler einer Formularbibliothek: setzt `data-invalid` und `aria-invalid`. Wird bei einer Änderung nicht zurückgesetzt. |
| `closeOnSelect` | `boolean` | `true` | Nach einer Auswahl schließen. |
| `allowsEmptyCollection` | `boolean` | `true` | Bei `false` öffnet sich das Popover nicht, wenn es nichts anzuzeigen gibt. |
| `loop` | `boolean` | `false` | Tastaturnavigation an den Enden umbrechen. |
| `placement` | `Placement` | `"bottom-start"` | Bevorzugte Platzierung des Popovers. |
| `offset` | `number` | `4` | Abstand zwischen Anker und Popover in Pixeln. |
| `matchWidth` | `boolean` | `true` | Setzt `--omniselect-anchor-width` auf dem Popover. |
| `portal` | `boolean \| Element` | `true` | `true` portiert in `document.body`, ein Element portiert dorthin, `false` rendert an Ort und Stelle. |
| `children` | `Snippet` | — | Die Parts. Root rendert kein Element. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | none | Zustand, IDs und Optionssammlung. |
| `Label` | `span` | Barrierefreier Name, vom Trigger referenziert. |
| `Control` | `div` | Gruppiert Trigger und Clear; das Popover ankert daran. |
| `Trigger` | `button` | `role="combobox"`; schaltet das Popover um und verarbeitet Tastatureingaben. |
| `Value` | `span` | Ausgewähltes Label oder Platzhalter. |
| `Clear` | `button` | Setzt die Auswahl zurück. Neben dem Trigger platzieren. |
| `Indicator` | `span` | Dekoratives Icon, `aria-hidden`. |
| `Popover` | `div` | Schwebende Fläche mit Flip und Shift, schließt durch Escape und Klick außerhalb. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"`, beschriftet durch sein Label; `disabled` wird kaskadiert. |
| `Item` | `div` | `role="option"`; nimmt `value`, `disabled`, `textValue` entgegen. |
| `ItemIndicator` | `span` | Wird nur gerendert, solange das zugehörige Item ausgewählt ist. |
| `Empty` | `div` | Wird gerendert, wenn es nichts anzuzeigen gibt. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | Hält das Popover im geschlossenen Zustand (versteckt) im DOM. |
| `Value` `placeholder` | `string` | — | Wird angezeigt, wenn nichts ausgewählt ist. |
| `Clear` `label` | `string` | `"Clear selection"` | Barrierefreier Name des Clear-Buttons. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | Wert der Option; der Trigger zeigt ihren Text an. Text für Value und Type-Ahead. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Öffnet beim ausgewählten, ersten oder letzten Item | Bewegt die Hervorhebung |
| Home / End | Öffnet beim ersten / letzten Item | Springt zum ersten / letzten Item |
| PageDown / PageUp | — | Bewegt sich um zehn Items |
| Enter / Space | Öffnet | Wählt das hervorgehobene Item aus |
| Alt+ArrowUp | — | Wählt das hervorgehobene Item aus und schließt |
| Tab | — | Wählt das hervorgehobene Item aus, schließt und bewegt den Fokus weiter |
| Escape | — | Schließt und gibt den Fokus an den Trigger zurück |
| Druckbare Zeichen | Wählt das passende Item aus | Hebt das passende Item hervor |
| Backspace / Delete | Leert die Auswahl, wenn ein `Clear` gemountet ist | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` oder `closed`. |
| `data-placeholder` | Trigger, Value | Nichts ist ausgewählt. |
| `data-highlighted` | Item | Hervorhebung durch Tastatur oder Zeiger. |
| `data-selected`, `data-state` | Item | Ausgewählt (`checked`) oder nicht. |
| `data-disabled` | Root-Parts, Item, Group | Deaktivierter Zustand. |
| `data-side`, `data-align` | Popover | Aufgelöste Platzierung. |
| `--omniselect-anchor-width` | Popover | Breite des Controls, für `matchWidth`. |
| `--omniselect-available-height` | Popover | Verfügbarer Platz auf der Seite des Popovers. |

### Combobox

Füge `Select.Input` hinzu, um Select in eine durchsuchbare Combobox zu verwandeln (WAI-ARIA Editable Combobox mit List Autocomplete). Das Eingabefeld übernimmt `role="combobox"` und behält den Fokus; der Trigger wird zu einem einfachen Button mit dem Label `triggerLabel`. Items werden während der Eingabe gefiltert.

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
| `inputValue`, `defaultInputValue` | `string` | `""` | Suchtext. Kontrolliert, wenn `inputValue` definiert ist. |
| `onInputChange` | `(text, reason) => void` | — | Grund: `input`, `select`, `clear`, `close` oder `reset`. |
| `filter` | `FilterFn \| false` | contains | Eigenes `(item, query) => boolean` oder `false`, um extern zu filtern (asynchrone Suche). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Öffnen, wenn das Eingabefeld den Fokus erhält oder während getippt wird. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Was das Eingabefeld nach einer Auswahl anzeigt. |
| `restoreOnBlur` | `boolean` | `true` | Stellt das ausgewählte Label wieder her, wenn das Eingabefeld den Fokus verliert. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Hebt den ersten Treffer beim Tippen hervor; wählt die Hervorhebung bei Tab aus. |
| `triggerLabel` | `string` | `"Show options"` | Barrierefreier Name des Triggers im Combobox-Modus. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Tippen | Bearbeitet den Text und öffnet die Liste | Filtert die Items |
| ArrowDown / ArrowUp | Öffnet beim ersten / letzten Item | Bewegt die Hervorhebung |
| Alt+ArrowDown | Öffnet ohne Hervorhebung | — |
| Enter | Wird dem Formular überlassen | Wählt das hervorgehobene Item aus |
| Escape | Leert den Text | Schließt und stellt das ausgewählte Label wieder her |
| Tab | — | Schließt; wählt nur mit `autoSelectOnTab` aus |
| Space | Tippt ein Leerzeichen | Tippt ein Leerzeichen |

Die Filterung berücksichtigt weder Diakritika noch Groß-/Kleinschreibung. Herausgefilterte Items bleiben registriert, rendern aber nichts, und eine Gruppe ohne Treffer blendet sich selbst aus. Während der IME-Komposition warten Tasten und Filterung auf das Ende der Komposition. Der Server rendert das Select-only-Markup, und der erste Client-Effekt wechselt zur Combobox-Semantik.

### Popover search

Platziere `Select.Input` innerhalb von `Select.Popover` über der Liste, um ein in das Dropdown eingebettetes Suchfeld zu erhalten. Der Trigger bleibt ein normales Select-Control (Platzhalter, Wert oder Chips). Das Öffnen des Popovers fokussiert das Eingabefeld, Pfeiltasten und Enter funktionieren beim Tippen, das Feld startet leer und wird bei jedem Schließen geleert, und Auswahlen verschieben es nie. Das Eingabefeld besitzt `role="combobox"`, während der Trigger sein Label und seinen Wert behält, Backspace im Feld entfernt keine Chips und der Fokus kehrt beim Schließen zum Trigger zurück. In der Inline-Combobox fokussiert ein Druck auf eine beliebige Stelle des Controls (nicht auf einen Button oder das Eingabefeld) das Eingabefeld und öffnet die Liste. Style das Control als einen abgerundeten Container, nutze `--omniselect-anchor-width` für die Breite des Popovers und setze das Suchfeld auf `position: sticky`; die Beispiele zeigen all dies.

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

Setze `multiple`, um ein Array von Werten auszuwählen. Die Liste bleibt nach einer Auswahl offen, `Value` verbindet die Labels, und `Value` stellt außerdem die ausgewählten Items bereit, damit du Chips rendern kannst. Das Pattern ist die Multiselectable Listbox von APG: `aria-multiselectable` auf der Liste und `aria-selected` auf jedem Item.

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
| `multiple` | `boolean` | `false` | Ein Array von Werten auswählen; `closeOnSelect` ist standardmäßig `false`. |
| `maxSelected` | `number` | — | Deaktiviert die übrigen Items, sobald diese Anzahl ausgewählt ist. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Höfliche Live-Region-Ansagen für Hinzufügungen und Entfernungen; Text für i18n überschreiben. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Öffnet | Schaltet das hervorgehobene Item um und bleibt offen |
| Shift+ArrowDown / Shift+ArrowUp | — | Bewegt und fügt das Item zur Auswahl hinzu |
| Ctrl+A / Cmd+A | — | Wählt jedes sichtbare Item aus (ohne `maxSelected`) |
| Backspace | Entfernt den letzten Wert, wenn das Eingabefeld leer ist (Combobox) | Entfernt den letzten Wert, wenn das Eingabefeld leer ist (Combobox) |

### Forms

Das Setzen von `name` (oder `required`) fügt ein visuell verstecktes natives `<select>` in Root ein, sodass der Wert genau wie ein `NativeSelect` an `<form>`-Übermittlung, `FormData`, Constraint-Validierung und Formular-Reset teilnimmt. Mehrere Werte werden als wiederholte Einträge übermittelt.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Feldname und ID des zugehörigen `<form>`. |
| `required` | `boolean` | `false` | Blockiert die Formularübermittlung, solange nichts ausgewählt ist; der Trigger erhält `data-invalid` und Fokus. |
| `value` in FormData | keys | — | Jeder Wert wird als sein `itemToKey`-String gesendet. |

Mit `Select.Input` leert eine Auswahl standardmäßig das Eingabefeld und lässt die Liste offen (`selectionBehavior="clear-input"`). Ein Formular-Reset stellt `defaultValue` wieder her (kontrolliert: es ruft `onValueChange` damit auf). Autofill über das versteckte Feld ordnet Schlüssel wieder Werten zu und ignoriert unbekannte Schlüssel.

### Async loading

`Select.LoadMore` ist ein Sentinel für paginierte Daten. Platziere es als letztes Element innerhalb von `Select.List`; es ruft `onLoadMore` auf, wenn es ins Sichtfeld gescrollt wird (oder wenn die Tastatur das letzte Item erreicht), solange die Liste offen ist, `hasMore` `true` ist und `isLoading` `false` ist. Die Bibliothek lädt niemals selbst: Du steuerst die Anfrage, den Seitenstatus und jegliches Debouncing.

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
| `isLoading` | `boolean` | **required** | Eine Seite wird geladen. |
| `hasMore` | `boolean` | **required** | Weitere Seiten sind vorhanden. |
| `onLoadMore` | `() => void` | **required** | Nächste Seite laden. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | Vorladeabstand rund um den Scroll-Container. |
| `...div props` | — | — | Werden an den Sentinel weitergeleitet, der `aria-hidden` ist. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Eine Seite wird geladen. |
| `data-has-more` | LoadMore | Weitere Seiten sind vorhanden. |
| `aria-busy` | List | Eine Seite wird geladen. |

Doppelte Anfragen werden blockiert, solange `isLoading` `true` ist. Wenn eine Seite fertig geladen ist und der Sentinel noch sichtbar bleibt (eine kurze Seite), wird die nächste Seite ohne weiteres Scrollen geladen. Items werden angehängt, ohne die Hervorhebung, die Scroll-Position oder den Fokus zu verschieben. Die Liste erhält `aria-busy` während des Ladens, `Empty` wartet bis zum Ladeende, und eine Live-Region kündigt den Fortschritt an (überschreibbar mit `messages.loading` und `messages.loaded`). Für asynchrone Suche kombiniere `filter={false}` mit `onInputChange` und `LoadMore`; ausgewählte Werte behalten ihre Labels über `itemToString`.

### Notes

- Items registrieren sich, solange das Popover gemountet ist. Bis es geöffnet wird, hat ein ausgewählter Wert kein Label: Übergib `itemToString` oder setze `forceMount` auf `Popover`, um die Items registriert zu halten (dadurch funktioniert Type-Ahead auch im geschlossenen Zustand).
- `Popover` bleibt mit `data-state="closed"` gemountet, bis seine CSS-Ausgangsanimation abgeschlossen ist, animiere also mit reinem CSS.
- Escape und Klicks außerhalb laufen über den gemeinsamen Layer-Stack von Overlay. Ein Select innerhalb eines Overlay-`Dialog` schließt bei Escape zuerst. Setze innerhalb eines modalen Dialogs `portal={false}` (oder portiere in den Dialog-Inhalt), da ein Modal andere Body-Kindelemente inert macht.
- `Clear` und `Indicator` dürfen nicht innerhalb von `Trigger` liegen, und `Item`, `Group` und `Empty` müssen innerhalb von `List` liegen; Development-Builds warnen andernfalls.

## Status

`NativeSelect`, `Select` (einfach, mehrfach, Formulare), Combobox-Suche und asynchrones Laden (`Select.LoadMore`) sind verfügbar. Das Paket exportiert außerdem die unten aufgeführten Overlay-Typen.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-svelte` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — Installations- und Importregeln für Svelte.

## License

MIT © Zealakit
