# @zealakit/omniselect-vanilla

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Headless Select und Combobox für Vanilla JavaScript und TypeScript. Das visuelle Styling liegt vollständig bei dir.

Gestalte die Teile mit deinem eigenen CSS und `data-*`-Zustandsattributen. Omniselect liefert weder CSS noch Icons oder Animationen aus.

> **Note**
> Omniselect ist eine fokussierte, headless Sammlung von Primitiven für Select und Combobox auf Basis von Zealakit Overlay. Es enthält kein CSS und rendert kein gestyltes Markup, sodass du die volle Kontrolle über das Erscheinungsbild behältst. Virtualisierung, erstellbare Optionen und integrierte Tag-Komponenten sind nicht implementiert.
>
> Omniselect ist kein Ersatz für eine vollständige UI-Bibliothek oder ein Design-System. Nutze es, wenn du barrierefreie Auswahl-Primitive benötigst, ohne ein großes UI-Kit einzubinden, oder wenn sich das Select deiner aktuellen Bibliothek schwer neu stylen lässt.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vanilla @zealakit/ui-engine
```

Peer-Dependencies: `@zealakit/omniselect` und `@zealakit/ui-engine` (sowie ggf. die Framework-Peer-Dependency). Nur ESM.

## NativeSelect

Ein semantisches `<select>` mit verknüpftem Label, Objektwerten und nativem Formularverhalten. Importiere es über den Einstiegspunkt `/native`, um Overlay aus deinem Bundle herauszuhalten.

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
| Root-Element | beliebig | Enthält das `<select>`. Kann auch das `<select>` selbst sein. |
| `label` | `label` | Über `for` mit dem Select verknüpft. |
| `[data-part="indicator"]` | beliebig | Dekorativer Slot, erhält `aria-hidden`. |

### Props

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `onValueChange` | `(value: string \| string[]) => void` | — | Wird bei jeder Benutzeränderung und beim Zurücksetzen des Formulars aufgerufen. |

`createNativeSelect(root, options)` gibt ein Handle zurück.

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| string[]` | Aktueller Key oder ein Array von Keys bei `multiple`. |
| `setValue(value)` | `void` | Per Key auswählen. Ruft `onValueChange` nicht auf. |
| `setInvalid(invalid)` | `void` | Feld als ungültig markieren (`data-invalid`, `aria-invalid`). |
| `refresh()` | `void` | `disabled`, `required` und die Auswahl neu einlesen. |
| `destroy()` | `void` | Listener entfernen. |

### Placeholder

Füge `selected` (und meist `disabled`) zur Platzhalter-Option mit leerem `value` hinzu. Browser wählen sonst die erste aktive Option. Das Control erhält `data-placeholder`, solange sie ausgewählt ist.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | Deaktivierter Zustand. |
| `data-required` | Control, Label | Das Feld ist erforderlich. |
| `data-invalid` | Control | Wird nach dem Browser-Ereignis `invalid` gesetzt und bei Änderung gelöscht. |
| `data-placeholder` | Control | Ein einzelner Wert ist leer. |

## Select

Ein benutzerdefiniertes Select mit schwebendem Popover auf Basis von Overlay. Es nutzt das WAI-ARIA-Pattern „select-only combobox“: Der Fokus bleibt auf dem Trigger und das hervorgehobene Element wird über `aria-activedescendant` angesagt. Importiere es über den Einstiegspunkt `/select`.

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
| `[data-part="trigger"]` | `button` | **Erforderlich.** Fokussierbarer Trigger. |
| `[data-part="popover"]` | beliebig | **Erforderlich.** Schwebende Fläche. |
| `[data-part="list"]` | beliebig | **Erforderlich.** Innerhalb des Popovers. |
| `[data-part="item"]` | beliebig | `data-value` ist der Key; `data-disabled` deaktiviert es. |
| `label`, `control`, `value`, `clear`, `indicator`, `group`, `group-label`, `item-indicator`, `empty` | beliebig | Optionale Teile, gefunden über `data-part`. |

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string \| null` | `null` | Anfangswert im unkontrollierten Modus. |
| `onValueChange` | `(value: string \| null) => void` | — | Wird aufgerufen, wenn sich der Wert ändert. |
| `defaultOpen` | `boolean` | `false` | Anfänglicher Öffnungszustand. |
| `onOpenChange` | `(open, reason) => void` | — | Wird mit dem neuen Zustand und einem Grund aufgerufen: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` oder `imperative`. |
| `disabled`, `required` | `boolean` | `false` | Blockiert Öffnen und Auswählen. |
| `closeOnSelect` | `boolean` | `true` | Nach einer Auswahl schließen. |
| `allowsEmptyCollection` | `boolean` | `true` | Bei `false` öffnet das Popover nicht, wenn nichts anzuzeigen ist. |
| `loop` | `boolean` | `false` | Tastaturnavigation an den Enden umbrechen. |
| `placement`, `offset`, `matchWidth` | native | see below | Bevorzugte Popover-Platzierung. |
| `portal` | `Element \| null` | `document.body` | `true` portaliert in `document.body`, ein Element portaliert dorthin, `false` rendert an Ort und Stelle. |
| `clearLabel` | `string` | `"Clear selection"` | Barrierefreier Name des Clear-Buttons. |

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| null` | Ausgewählter Key. |
| `setValue(value)` | `void` | Per Key auswählen. Ruft `onValueChange` nicht auf. |
| `setInvalid(invalid)` | `void` | Feld als ungültig markieren (`data-invalid`, `aria-invalid`). |
| `open()`, `close()` | `void` | Sichtbarkeit ändern. |
| `refresh()` | `void` | Elemente nach Änderung des Markups neu einlesen. |
| `destroy()` | `void` | Listener und Overlay entfernen. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Öffnet beim ausgewählten, ersten oder letzten Element | Bewegt die Hervorhebung |
| Home / End | Öffnet beim ersten / letzten Element | Springt zum ersten / letzten Element |
| PageDown / PageUp | — | Bewegt um zehn Elemente |
| Enter / Space | Öffnet | Wählt das hervorgehobene Element |
| Alt+ArrowUp | — | Wählt das hervorgehobene Element und schließt |
| Tab | — | Wählt das hervorgehobene Element, schließt und bewegt den Fokus weiter |
| Escape | — | Schließt und gibt den Fokus an den Trigger zurück |
| Druckbare Zeichen | Wählt das passende Element | Hebt das passende Element hervor |
| Backspace / Delete | Löscht, wenn ein `Clear` eingehängt ist | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` oder `closed`. |
| `data-placeholder` | Trigger, Value | Nichts ausgewählt. |
| `data-highlighted` | Item | Tastatur- oder Zeiger-Hervorhebung. |
| `data-selected`, `data-state` | Item | Ausgewählt (`checked`) oder nicht. |
| `data-disabled` | Root-Teile, Item, Group | Deaktivierter Zustand. |
| `data-side`, `data-align` | Popover | Aufgelöste Platzierung. |
| `--omniselect-anchor-width` | Popover | Breite des Controls, für `matchWidth`. |
| `--omniselect-available-height` | Popover | Verbleibender Platz auf der Seite des Popovers. |

### Combobox

Füge `Select.Input` hinzu, um das Select in eine durchsuchbare Combobox zu verwandeln (WAI-ARIA editable combobox mit List-Autovervollständigung). Das Input erhält `role="combobox"` und behält den Fokus; der Trigger wird ein normaler Button mit dem Label `triggerLabel`. Elemente werden während der Eingabe gefiltert.

```html
<div data-part="control">
  <input data-part="input" type="text" placeholder="Search fruit" />
  <button data-part="trigger" type="button">▾</button>
</div>
```

### Combobox props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inputValue`, `defaultInputValue` | `string` | `""` | Suchtext. Kontrolliert, wenn `inputValue` definiert ist. |
| `onInputChange` | `(text, reason) => void` | — | Grund: `input`, `select`, `clear`, `close` oder `reset`. |
| `filter` | `FilterFn \| false` | contains | Benutzerdefiniertes `(item, query) => boolean` oder `false` für externe Filterung (asynchrone Suche). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Öffnen, wenn das Input den Fokus erhält oder während der Eingabe. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Was das Input nach einer Auswahl anzeigt. |
| `restoreOnBlur` | `boolean` | `true` | Stellt das ausgewählte Label wieder her, wenn das Input den Fokus verliert. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Ersten Treffer beim Tippen hervorheben; Hervorhebung bei Tab auswählen. |
| `triggerLabel` | `string` | `"Show options"` | Barrierefreier Name des Triggers im Combobox-Modus. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Tippen | Bearbeitet den Text und öffnet die Liste | Filtert die Elemente |
| ArrowDown / ArrowUp | Öffnet beim ersten / letzten Element | Bewegt die Hervorhebung |
| Alt+ArrowDown | Öffnet ohne Hervorhebung | — |
| Enter | Wird dem Formular überlassen | Wählt das hervorgehobene Element |
| Escape | Löscht den Text | Schließt und stellt das ausgewählte Label wieder her |
| Tab | — | Schließt; wählt nur mit `autoSelectOnTab` |
| Space | Gibt ein Leerzeichen ein | Gibt ein Leerzeichen ein |

Die Filterung ignoriert Diakritika und Groß-/Kleinschreibung. Herausgefilterte Elemente bleiben registriert, rendern aber nichts, und eine Gruppe ohne Treffer blendet sich aus. Während der IME-Komposition warten Tasten und Filterung auf das Ende der Komposition. Der Server rendert das Select-only-Markup, und der erste Client-Effekt wechselt zur Combobox-Semantik.

### Popover search

Platziere `Select.Input` innerhalb von `Select.Popover` über der Liste, um ein Suchfeld direkt im Dropdown einzubetten. Der Trigger bleibt ein normales Select-Control (Platzhalter, Wert oder Chips). Das Öffnen des Popovers fokussiert das Input, Pfeiltasten und Enter funktionieren beim Tippen, das Feld startet leer und wird bei jedem Schließen geleert, und Auswahlen verschieben es nie. Das Input besitzt `role="combobox"`, während der Trigger sein Label und seinen Wert behält, Backspace im Feld entfernt keine Chips, und beim Schließen kehrt der Fokus zum Trigger zurück. In der Inline-Combobox fokussiert ein Klick irgendwo auf das Control (nicht auf Button oder Input) das Input und öffnet die Liste. Style das Control als einen abgerundeten Container, nutze `--omniselect-anchor-width` für die Popover-Breite und gib dem Suchfeld `position: sticky`; die Beispiele zeigen all dies.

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

Setze `multiple`, um ein Array von Werten auszuwählen. Die Liste bleibt nach einer Auswahl offen, `Value` verbindet die Labels und `Value` stellt außerdem die ausgewählten Elemente bereit, damit du Chips rendern kannst. Das Pattern ist APGs multiselectable Listbox: `aria-multiselectable` auf der Liste und `aria-selected` auf jedem Element.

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
| `multiple` | `boolean` | `false` | Wählt ein Array von Werten aus; `closeOnSelect` ist standardmäßig `false`. |
| `maxSelected` | `number` | — | Deaktiviert verbleibende Elemente, sobald diese Anzahl erreicht ist. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Höfliche Live-Region-Ansagen für Hinzufügen und Entfernen; Text für i18n überschreibbar. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Öffnet | Schaltet das hervorgehobene Element um und lässt die Liste offen |
| Shift+ArrowDown / Shift+ArrowUp | — | Bewegt und fügt das Element zur Auswahl hinzu |
| Ctrl+A / Cmd+A | — | Wählt alle sichtbaren Elemente (ohne `maxSelected`) |
| Backspace | Entfernt den letzten Wert, wenn das Input leer ist (Combobox) | Entfernt den letzten Wert, wenn das Input leer ist (Combobox) |

### Forms

Das Setzen von `name` (oder `required`) fügt ein visuell verstecktes natives `<select>` in Root ein, sodass der Wert genau wie ein `NativeSelect` an `<form>`-Submit, `FormData`, Constraint-Validierung und Formular-Reset teilnimmt. Mehrere Werte werden als wiederholte Einträge übermittelt.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Feldname und id des zugehörigen `<form>`. |
| `required` | `boolean` | `false` | Blockiert das Absenden des Formulars, solange nichts ausgewählt ist; der Trigger erhält `data-invalid` und Fokus. |
| `value` in FormData | keys | — | Jeder Wert wird als sein `itemToKey`-String gesendet. |

Mit `Select.Input` leert eine Auswahl das Input und hält die Liste standardmäßig offen (`selectionBehavior="clear-input"`). Ein Formular-Reset stellt `defaultValue` wieder her (kontrolliert: ruft `onValueChange` damit auf). Autofill über das versteckte Feld ordnet Keys wieder Werten zu und ignoriert unbekannte Keys.

### Async loading

`Select.LoadMore` ist ein Sentinel für paginierte Daten. Platziere ihn als Letztes in `Select.List`; er ruft `onLoadMore` auf, wenn er ins Sichtfeld scrollt (oder die Tastatur das letzte Element erreicht), während die Liste offen ist, `hasMore` `true` und `isLoading` `false` ist. Die Bibliothek lädt niemals selbst: Du steuerst Request, Seitenstatus und Debouncing.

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
| `onLoadMore` | `() => void` | — | Lädt die nächste Seite. Benötigt einen `[data-part="load-more"]`-Sentinel am Ende der Liste. |
| `setLoadMore({ isLoading, hasMore })` | `(state) => void` | — | Meldet den Seitenstatus; blockiert doppelte Requests während des Ladens. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Eine Seite wird geladen. |
| `data-has-more` | LoadMore | Weitere Seiten vorhanden. |
| `aria-busy` | List | Eine Seite wird geladen. |

Doppelte Requests werden blockiert, solange `isLoading` `true` ist. Wenn eine Seite fertig ist und der Sentinel noch sichtbar ist (eine kurze Seite), lädt die nächste Seite ohne weiteres Scrollen. Elemente werden angehängt, ohne Hervorhebung, Scrollposition oder Fokus zu verschieben. Die Liste erhält `aria-busy` während des Ladens, `Empty` wartet bis zum Ende des Ladens und eine Live-Region meldet den Fortschritt (überschreibbar mit `messages.loading` und `messages.loaded`). Für asynchrone Suche kombiniere `filter={false}` mit `onInputChange` und `LoadMore`; ausgewählte Werte behalten ihre Labels über `itemToString`.

### Notes

- Elemente registrieren sich, solange das Popover eingehängt ist. Vor dem Öffnen hat ein ausgewählter Wert kein Label: Übergib `itemToString` oder setze `forceMount` auf `Popover`, um die Elemente registriert zu halten (so funktioniert auch Type-Ahead im geschlossenen Zustand).
- `Popover` bleibt mit `data-state="closed"` eingehängt, bis die CSS-Ausgangsanimation endet; animiere daher mit reinem CSS.
- Escape und Klicks außerhalb laufen über den gemeinsamen Layer-Stack von Overlay. Ein Select innerhalb eines Overlay-`Dialog` schließt bei Escape zuerst. Innerhalb eines modalen Dialogs setze `portal={false}` (oder portaliere in den Dialoginhalt), da ein Modal andere Body-Kinder auf `inert` setzt.
- `Clear` und `Indicator` dürfen nicht in `Trigger` liegen, und `Item`, `Group` sowie `Empty` müssen in `List` liegen; Development-Builds warnen andernfalls.
- Werte sind Strings. Elemente leben im Markup und werden mit `refresh()` neu eingelesen; das Popover blendet beim Schließen sofort aus und hat daher keine Ausgangsanimation.

## Status

`NativeSelect`, `Select` (Einzel-, Mehrfachauswahl, Formulare), Combobox-Suche und asynchrones Laden (`Select.LoadMore`) sind verfügbar. Das Paket exportiert außerdem die folgenden Overlay-Typen.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vanilla` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — Installations- und Importregeln für Vanilla.

## License

MIT © Zealakit
