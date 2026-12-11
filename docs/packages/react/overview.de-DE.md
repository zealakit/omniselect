# @zealakit/omniselect-react

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless Select und Combobox für React. Das visuelle Styling liegt vollständig bei Ihnen.

Stylen Sie die Teile mit Ihrem eigenen CSS und `data-*`-Zustandsattributen. Omniselect liefert weder CSS noch Icons oder Animationen mit.

> **Note**
> Omniselect ist eine fokussierte, headless Sammlung von Primitiven für Select und Combobox auf Basis von Zealakit Overlay. Es enthält kein CSS und rendert kein gestyltes Markup, sodass Sie die volle Kontrolle über das Design behalten. Virtualisierung, erstellbare Optionen und integrierte Tag-Komponenten sind nicht implementiert.
>
> Omniselect ersetzt keine vollständige UI-Bibliothek oder ein Design-System. Nutzen Sie es, wenn Sie barrierefreie Auswahl-Primitive ohne ein großes Kit benötigen oder wenn sich das Select Ihrer aktuellen Bibliothek schwer umstylen lässt.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-react @zealakit/ui-engine
```

Peer-Abhängigkeiten: `@zealakit/omniselect` und `@zealakit/ui-engine` (sowie das Framework-Peer, falls zutreffend). Nur ESM.

## NativeSelect

Ein semantisches `<select>` mit verknüpftem Label, Objektwerten und nativem Formularverhalten. Importieren Sie es über den `/native`-Einstiegspunkt, um Overlay aus Ihrem Bundle herauszuhalten.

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
| `value` | `T \| null` (`T[]` with `multiple`) | — | Kontrollierter Wert. |
| `defaultValue` | same | `null` (`[]`) | Anfangswert im unkontrollierten Modus. |
| `onValueChange` | `(value) => void` | — | Wird bei jeder Benutzeränderung und beim Formular-Reset aufgerufen. |
| `multiple` | `boolean` | `false` | Wählt ein Array statt eines einzelnen Werts. |
| `itemToKey` | `(value: T) => string` | `String` | Bildet einen Wert auf `<option value>` und den übermittelten Formularwert ab. |
| `name`, `form`, `required`, `disabled`, `autoComplete` | native | — | Werden an das `<select>` weitergeleitet. |
| `invalid` | `boolean` | `false` | Markiert das Feld von außen als ungültig, z. B. durch einen Fehler einer Formularbibliothek: setzt `data-invalid` und `aria-invalid`. Wird bei einer Änderung nicht gelöscht. |
| `children` | `ReactNode` | — | Die Teile. Root rendert kein Element. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | keines | Hält Wert, Formular-Props und die Optionssammlung. |
| `Label` | `label` | Mit dem Control verknüpft. |
| `Control` | `select` | Das einzige fokussierbare Element. Weitere Props werden weitergeleitet. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`; Deaktivieren deaktiviert auch die enthaltenen Optionen. |
| `Indicator` | `span` | Dekorativer Slot, `aria-hidden`. |

### Placeholder

Rendern Sie eine Option mit dem Wert `null` für den leeren Zustand. Ihr Key ist `""`, und das Control erhält `data-placeholder`, solange sie ausgewählt ist.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | Deaktivierter Zustand. |
| `data-required` | Control, Label | Das Feld ist erforderlich. |
| `data-invalid` | Control | Nach dem `invalid`-Event des Browsers gesetzt, bei Änderung gelöscht. |
| `data-placeholder` | Control | Ein einzelner Wert ist leer. |

## Select

Ein benutzerdefiniertes Select mit schwebendem Popover, aufgebaut auf Overlay. Es nutzt das WAI-ARIA Select-Only-Combobox-Muster: Der Fokus bleibt auf dem Trigger und das hervorgehobene Element wird über `aria-activedescendant` angekündigt. Importieren Sie es über den `/select`-Einstiegspunkt.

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
| `value` | `T \| null` | — | Ausgewählter Wert. Kontrolliert, wenn definiert. |
| `defaultValue` | `T \| null` | `null` | Anfangswert im unkontrollierten Modus. |
| `onValueChange` | `(value: T \| null) => void` | — | Wird aufgerufen, wenn sich der Wert ändert. |
| `open` | `boolean` | — | Kontrollierter Öffnungszustand. |
| `defaultOpen` | `boolean` | `false` | Anfänglicher Öffnungszustand. |
| `onOpenChange` | `(open, reason) => void` | — | Wird mit dem neuen Zustand und einem Grund aufgerufen: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` oder `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | Bildet einen Wert auf einen stabilen String-Key ab. Standard `String`. |
| `itemToString` | `(value: T) => string` | `String` | Beschriftung für einen ausgewählten Wert, dessen Element nicht gemountet ist. |
| `disabled`, `required` | `boolean` | `false` | Blockiert das Öffnen und Auswählen. |
| `invalid` | `boolean` | `false` | Markiert das Feld von außen als ungültig, z. B. durch einen Fehler einer Formularbibliothek: setzt `data-invalid` und `aria-invalid`. Wird bei einer Änderung nicht gelöscht. |
| `closeOnSelect` | `boolean` | `true` | Nach einer Auswahl schließen. |
| `allowsEmptyCollection` | `boolean` | `true` | Bei `false` öffnet sich das Popover nicht, wenn es nichts anzuzeigen gibt. |
| `loop` | `boolean` | `false` | Tastaturnavigation an den Enden umbrechen. |
| `placement` | `Placement` | `"bottom-start"` | Bevorzugte Platzierung des Popovers. |
| `offset` | `number` | `4` | Abstand zwischen Anker und Popover in Pixeln. |
| `matchWidth` | `boolean` | `true` | Setzt `--omniselect-anchor-width` auf dem Popover. |
| `portal` | `boolean \| Element` | `true` | `true` portaliert nach `document.body`, ein Element portaliert dorthin, `false` rendert an Ort und Stelle. |
| `children` | `ReactNode` | — | Die Teile. Root rendert kein Element. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | keines | Zustand, IDs und die Optionssammlung. |
| `Label` | `span` | Barrierefreier Name, vom Trigger referenziert. |
| `Control` | `div` | Gruppiert Trigger und Clear; das Popover ankert daran. |
| `Trigger` | `button` | `role="combobox"`; schaltet das Popover um und verarbeitet die Tastatur. |
| `Value` | `span` | Ausgewählte Beschriftung oder Platzhalter. |
| `Clear` | `button` | Setzt die Auswahl zurück. Neben dem Trigger platzieren. |
| `Indicator` | `span` | Dekoratives Icon, `aria-hidden`. |
| `Popover` | `div` | Schwebende Fläche mit Flip und Shift, schließt bei Escape und Außenklick. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"`, beschriftet durch ihr Label; `disabled` vererbt sich nach unten. |
| `Item` | `div` | `role="option"`; akzeptiert `value`, `disabled`, `textValue`. |
| `ItemIndicator` | `span` | Wird nur gerendert, solange das Element ausgewählt ist. |
| `Empty` | `div` | Wird gerendert, wenn es nichts anzuzeigen gibt. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | Hält das Popover im DOM (versteckt), während es geschlossen ist. |
| `Value` `placeholder` | `string` | — | Wird angezeigt, wenn nichts ausgewählt ist. |
| `Clear` `label` | `string` | `"Clear selection"` | Barrierefreier Name der Clear-Schaltfläche. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | Wert der Option; der Trigger zeigt ihren Text. Text für Value und Type-ahead. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Öffnet beim ausgewählten, ersten oder letzten Element | Verschiebt die Hervorhebung |
| Home / End | Öffnet beim ersten / letzten Element | Springt zum ersten / letzten Element |
| PageDown / PageUp | — | Bewegt sich um zehn Elemente |
| Enter / Space | Öffnet | Wählt das hervorgehobene Element aus |
| Alt+ArrowUp | — | Wählt das hervorgehobene Element aus und schließt |
| Tab | — | Wählt das hervorgehobene Element aus, schließt und bewegt den Fokus weiter |
| Escape | — | Schließt und gibt den Fokus an den Trigger zurück |
| Druckbare Zeichen | Wählt das passende Element aus | Hebt das passende Element hervor |
| Backspace / Delete | Löscht, wenn ein `Clear` gemountet ist | — |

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
| `--omniselect-available-height` | Popover | Verfügbarer Platz auf der Seite des Popovers. |

### Combobox

Fügen Sie `Select.Input` hinzu, um Select in eine durchsuchbare Combobox zu verwandeln (WAI-ARIA Editable Combobox mit List Autocomplete). Das Eingabefeld erhält `role="combobox"` und behält den Fokus; der Trigger wird zu einem normalen Button mit dem Namen `triggerLabel`. Elemente werden beim Tippen gefiltert.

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
| `inputValue`, `defaultInputValue` | `string` | `""` | Suchtext. Kontrolliert, wenn `inputValue` definiert ist. |
| `onInputChange` | `(text, reason) => void` | — | Grund: `input`, `select`, `clear`, `close` oder `reset`. |
| `filter` | `FilterFn \| false` | contains | Benutzerdefiniertes `(item, query) => boolean`, oder `false` für externe Filterung (asynchrone Suche). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Öffnet, wenn das Eingabefeld den Fokus erhält oder beim Tippen. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Was das Eingabefeld nach einer Auswahl anzeigt. |
| `restoreOnBlur` | `boolean` | `true` | Stellt die ausgewählte Beschriftung wieder her, wenn das Eingabefeld den Fokus verliert. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Ersten Treffer beim Tippen hervorheben; Hervorhebung bei Tab auswählen. |
| `triggerLabel` | `string` | `"Show options"` | Barrierefreier Name des Triggers im Combobox-Modus. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Tippen | Bearbeitet den Text und öffnet die Liste | Filtert die Elemente |
| ArrowDown / ArrowUp | Öffnet beim ersten / letzten Element | Verschiebt die Hervorhebung |
| Alt+ArrowDown | Öffnet ohne Hervorhebung | — |
| Enter | Wird dem Formular überlassen | Wählt das hervorgehobene Element aus |
| Escape | Löscht den Text | Schließt und stellt die ausgewählte Beschriftung wieder her |
| Tab | — | Schließt; wählt nur mit `autoSelectOnTab` aus |
| Space | Tippt ein Leerzeichen | Tippt ein Leerzeichen |

Die Filterung berücksichtigt weder Diakritika noch Groß-/Kleinschreibung. Herausgefilterte Elemente bleiben registriert, rendern aber nichts, und eine Gruppe ohne Treffer blendet sich aus. Während einer IME-Komposition warten Tasten und Filterung auf das Ende der Komposition. Der Server rendert das Select-Only-Markup, und der erste Client-Effect wechselt zur Combobox-Semantik.

### Popover search

Platzieren Sie `Select.Input` innerhalb von `Select.Popover` über der Liste, um ein Suchfeld im Dropdown einzubetten. Der Trigger bleibt ein normales Select-Control (Platzhalter, Wert oder Chips). Das Öffnen des Popovers fokussiert das Eingabefeld, Pfeiltasten und Enter funktionieren beim Tippen, das Feld startet leer und wird bei jedem Schließen geleert, und Auswahlen verschieben es nie. Das Eingabefeld besitzt `role="combobox"`, während der Trigger sein Label und seinen Wert behält, Backspace im Feld entfernt keine Chips, und beim Schließen kehrt der Fokus zum Trigger zurück. In der Inline-Combobox fokussiert ein Druck irgendwo auf dem Control (nicht auf einem Button oder dem Eingabefeld) das Eingabefeld und öffnet die Liste. Stylen Sie das Control als einen abgerundeten Container, verwenden Sie `--omniselect-anchor-width` für die Popover-Breite und geben Sie dem Suchfeld `position: sticky`; die Beispiele zeigen all dies.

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

Setzen Sie `multiple`, um ein Array von Werten auszuwählen. Die Liste bleibt nach einer Auswahl offen, `Value` verbindet die Beschriftungen und stellt zudem die ausgewählten Elemente bereit, damit Sie Chips rendern können. Das Muster ist die Multiselectable Listbox von APG: `aria-multiselectable` auf der Liste und `aria-selected` auf jedem Element.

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
| `multiple` | `boolean` | `false` | Ein Array von Werten auswählen; `closeOnSelect` ist standardmäßig `false`. |
| `maxSelected` | `number` | — | Deaktiviert die übrigen Elemente, sobald so viele ausgewählt sind. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Höfliche Live-Region-Ansagen beim Hinzufügen und Entfernen; Text für i18n überschreiben. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Öffnet | Schaltet das hervorgehobene Element um und bleibt offen |
| Shift+ArrowDown / Shift+ArrowUp | — | Bewegt sich und fügt das Element zur Auswahl hinzu |
| Ctrl+A / Cmd+A | — | Wählt jedes sichtbare Element aus (ohne `maxSelected`) |
| Backspace | Entfernt den letzten Wert, wenn das Eingabefeld leer ist (Combobox) | Entfernt den letzten Wert, wenn das Eingabefeld leer ist (Combobox) |

### Forms

Das Setzen von `name` (oder `required`) fügt ein visuell verstecktes natives `<select>` in Root ein, sodass der Wert genau wie ein `NativeSelect` an `<form>`-Übermittlung, `FormData`, Constraint-Validierung und Formular-Reset teilnimmt. Mehrere Werte werden als wiederholte Einträge übermittelt.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Feldname und ID des zugehörigen `<form>`. |
| `required` | `boolean` | `false` | Blockiert die Formularübermittlung, solange nichts ausgewählt ist; der Trigger erhält `data-invalid` und den Fokus. |
| `value` in FormData | keys | — | Jeder Wert wird als sein `itemToKey`-String gesendet. |

Mit `Select.Input` leert eine Auswahl standardmäßig das Eingabefeld und hält die Liste offen (`selectionBehavior="clear-input"`). Ein Formular-Reset stellt `defaultValue` wieder her (kontrolliert: ruft `onValueChange` damit auf). Autofill über das versteckte Feld bildet Keys zurück auf Werte ab und ignoriert unbekannte Keys.

### Async loading

`Select.LoadMore` ist ein Sentinel für paginierte Daten. Platzieren Sie ihn als Letztes in `Select.List`; er ruft `onLoadMore` auf, wenn er beim Scrollen sichtbar wird (oder wenn die Tastatur das letzte Element erreicht), solange die Liste offen ist, `hasMore` gleich `true` und `isLoading` gleich `false` ist. Die Bibliothek lädt niemals selbst: Sie steuern den Request, den Seitenstatus und jegliches Debouncing.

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
| `isLoading` | `boolean` | **required** | Eine Seite wird geladen. |
| `hasMore` | `boolean` | **required** | Weitere Seiten sind vorhanden. |
| `onLoadMore` | `() => void` | **required** | Nächste Seite laden. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | Prefetch-Abstand um den Scroll-Container. |
| `...div props` | — | — | Werden an den Sentinel weitergeleitet, der `aria-hidden` trägt. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Eine Seite wird geladen. |
| `data-has-more` | LoadMore | Weitere Seiten sind vorhanden. |
| `aria-busy` | List | Eine Seite wird geladen. |

Doppelte Requests werden blockiert, solange `isLoading` gleich `true` ist. Wenn eine Seite fertig ist und der Sentinel noch sichtbar bleibt (eine kurze Seite), lädt die nächste Seite ohne weiteres Scrollen. Elemente werden angehängt, ohne die Hervorhebung, die Scroll-Position oder den Fokus zu verschieben. Die Liste erhält während des Ladens `aria-busy`, `Empty` wartet bis zum Ladeende und eine Live-Region kündigt den Fortschritt an (überschreibbar mit `messages.loading` und `messages.loaded`). Für asynchrone Suche kombinieren Sie `filter={false}` mit `onInputChange` und `LoadMore`; ausgewählte Werte behalten ihre Beschriftungen über `itemToString`.

### Notes

- Elemente werden registriert, solange das Popover gemountet ist. Vor dem Öffnen hat ein ausgewählter Wert keine Beschriftung: Übergeben Sie `itemToString` oder setzen Sie `forceMount` auf `Popover`, um die Elemente registriert zu halten (dadurch funktioniert auch Type-ahead im geschlossenen Zustand).
- `Popover` bleibt mit `data-state="closed"` gemountet, bis seine CSS-Exit-Animation endet; animieren Sie daher mit reinem CSS.
- Escape und Außenklicks laufen über den gemeinsamen Layer-Stack von Overlay. Ein Select in einem Overlay-`Dialog` schließt bei Escape zuerst. In einem modalen Dialog setzen Sie `portal={false}` (oder portalieren in den Dialog-Inhalt), da ein Modal andere Body-Kinder als inert markiert.
- `Clear` und `Indicator` dürfen nicht innerhalb von `Trigger` liegen, und `Item`, `Group` sowie `Empty` müssen innerhalb von `List` liegen; Development-Builds warnen andernfalls.

## Status

`NativeSelect`, `Select` (Einzelauswahl, Mehrfachauswahl, Formulare), Combobox-Suche und asynchrones Laden (`Select.LoadMore`) sind verfügbar. Das Paket exportiert außerdem die folgenden Overlay-Typen.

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

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — Installations- und Importregeln für React.

## License

MIT © Zealakit
