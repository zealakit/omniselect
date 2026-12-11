# @zealakit/omniselect-vanilla

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Select et Combobox headless pour JavaScript et TypeScript vanilla. Vous gardez la maîtrise du style visuel.

Stylisez les parties avec votre propre CSS et les attributs d'état `data-*`. Omniselect ne fournit ni CSS, ni icônes, ni animations.

> **Note**
> Omniselect est un ensemble ciblé de primitives headless pour Select et Combobox, construit sur Zealakit Overlay. Il ne fournit aucun CSS et ne rend aucun balisage stylé, vous laissant le contrôle total du rendu visuel. La virtualisation, les options créables et les composants de tags intégrés ne sont pas implémentés.
>
> Omniselect ne remplace pas une bibliothèque d'interface complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives de sélection accessibles sans adopter un kit volumineux, ou lorsque le select de votre bibliothèque actuelle est difficile à restyler.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vanilla @zealakit/ui-engine
```

Dépendances peer : `@zealakit/omniselect` et `@zealakit/ui-engine` (plus la dépendance peer du framework si applicable). ESM uniquement.

## NativeSelect

Un `<select>` sémantique avec un label lié, des valeurs objet et un comportement de formulaire natif. Importez-le depuis le point d'entrée `/native` pour exclure Overlay de votre bundle.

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
| élément racine | quelconque | Contient le `<select>`. Peut être le `<select>` lui-même. |
| `label` | `label` | Lié au select via `for`. |
| `[data-part="indicator"]` | quelconque | Emplacement décoratif, configuré avec `aria-hidden`. |

### Props

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `onValueChange` | `(value: string \| string[]) => void` | — | Appelé à chaque changement utilisateur et lors de la réinitialisation du formulaire. |

`createNativeSelect(root, options)` retourne un handle.

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| string[]` | Clé actuelle, ou tableau de clés avec `multiple`. |
| `setValue(value)` | `void` | Sélectionne par clé. N'appelle pas `onValueChange`. |
| `setInvalid(invalid)` | `void` | Marque le champ comme invalide (`data-invalid`, `aria-invalid`). |
| `refresh()` | `void` | Relit `disabled`, `required` et la sélection. |
| `destroy()` | `void` | Supprime les écouteurs. |

### Placeholder

Ajoutez `selected` (et généralement `disabled`) à l'option placeholder ayant une `value` vide. Sinon, les navigateurs sélectionnent la première option active. Le contrôle reçoit `data-placeholder` tant qu'elle est sélectionnée.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | État désactivé. |
| `data-required` | Control, Label | Le champ est requis. |
| `data-invalid` | Control | Défini après l'événement navigateur `invalid`, effacé au changement. |
| `data-placeholder` | Control | Une valeur unique est vide. |

## Select

Un select personnalisé avec un popover flottant, construit sur Overlay. Il suit le pattern WAI-ARIA select-only combobox : le focus reste sur le trigger et l'élément surligné est annoncé via `aria-activedescendant`. Importez-le depuis le point d'entrée `/select`.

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
| `[data-part="trigger"]` | `button` | **Requis.** Trigger focalisable. |
| `[data-part="popover"]` | quelconque | **Requis.** Surface flottante. |
| `[data-part="list"]` | quelconque | **Requis.** À l'intérieur du popover. |
| `[data-part="item"]` | quelconque | `data-value` est la clé ; `data-disabled` le désactive. |
| `label`, `control`, `value`, `clear`, `indicator`, `group`, `group-label`, `item-indicator`, `empty` | quelconque | Parties optionnelles, trouvées par `data-part`. |

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string \| null` | `null` | Valeur initiale en mode non contrôlé. |
| `onValueChange` | `(value: string \| null) => void` | — | Appelé lorsque la valeur change. |
| `defaultOpen` | `boolean` | `false` | État d'ouverture initial. |
| `onOpenChange` | `(open, reason) => void` | — | Appelé avec le nouvel état et une raison : `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty`, ou `imperative`. |
| `disabled`, `required` | `boolean` | `false` | Empêche l'ouverture et la sélection. |
| `closeOnSelect` | `boolean` | `true` | Ferme après une sélection. |
| `allowsEmptyCollection` | `boolean` | `true` | À `false`, le popover ne s'ouvre pas s'il n'y a rien à afficher. |
| `loop` | `boolean` | `false` | Boucle la navigation clavier aux extrémités. |
| `placement`, `offset`, `matchWidth` | native | see below | Placement préféré du popover. |
| `portal` | `Element \| null` | `document.body` | `true` envoie vers `document.body`, un élément y fait un portail, `false` rend sur place. |
| `clearLabel` | `string` | `"Clear selection"` | Nom accessible du bouton Clear. |

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| null` | Clé sélectionnée. |
| `setValue(value)` | `void` | Sélectionne par clé. N'appelle pas `onValueChange`. |
| `setInvalid(invalid)` | `void` | Marque le champ comme invalide (`data-invalid`, `aria-invalid`). |
| `open()`, `close()` | `void` | Change la visibilité. |
| `refresh()` | `void` | Relit les éléments après modification du balisage. |
| `destroy()` | `void` | Supprime les écouteurs et l'overlay. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Ouvre sur l'élément sélectionné, le premier ou le dernier | Déplace le surlignage |
| Home / End | Ouvre sur le premier / dernier élément | Va au premier / dernier élément |
| PageDown / PageUp | — | Déplace de dix éléments |
| Enter / Space | Ouvre | Sélectionne l'élément surligné |
| Alt+ArrowUp | — | Sélectionne l'élément surligné et ferme |
| Tab | — | Sélectionne l'élément surligné, ferme et déplace le focus |
| Escape | — | Ferme et rend le focus au trigger |
| Caractères imprimables | Sélectionne l'élément correspondant | Surligne l'élément correspondant |
| Backspace / Delete | Efface lorsqu'un `Clear` est monté | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` ou `closed`. |
| `data-placeholder` | Trigger, Value | Rien n'est sélectionné. |
| `data-highlighted` | Item | Surlignage clavier ou pointeur. |
| `data-selected`, `data-state` | Item | Sélectionné (`checked`) ou non. |
| `data-disabled` | Parties racine, Item, Group | État désactivé. |
| `data-side`, `data-align` | Popover | Placement résolu. |
| `--omniselect-anchor-width` | Popover | Largeur du contrôle, pour `matchWidth`. |
| `--omniselect-available-height` | Popover | Espace restant du côté du popover. |

### Combobox

Ajoutez `Select.Input` pour transformer le Select en combobox avec recherche (combobox éditable WAI-ARIA avec autocomplétion de liste). L'input prend `role="combobox"` et garde le focus ; le trigger devient un simple bouton étiqueté par `triggerLabel`. Les éléments sont filtrés à mesure que l'utilisateur saisit.

```html
<div data-part="control">
  <input data-part="input" type="text" placeholder="Search fruit" />
  <button data-part="trigger" type="button">▾</button>
</div>
```

### Combobox props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inputValue`, `defaultInputValue` | `string` | `""` | Texte de recherche. Contrôlé quand `inputValue` est défini. |
| `onInputChange` | `(text, reason) => void` | — | Raison : `input`, `select`, `clear`, `close`, ou `reset`. |
| `filter` | `FilterFn \| false` | contains | Fonction personnalisée `(item, query) => boolean`, ou `false` pour filtrer à l'extérieur (recherche asynchrone). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Ouvre quand l'input reçoit le focus ou pendant la saisie. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Ce que l'input affiche après une sélection. |
| `restoreOnBlur` | `boolean` | `true` | Remet le libellé sélectionné quand l'input perd le focus. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Surligne la première correspondance à la saisie ; sélectionne le surlignage sur Tab. |
| `triggerLabel` | `string` | `"Show options"` | Nom accessible du trigger en mode combobox. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Saisie | Modifie le texte et ouvre la liste | Filtre les éléments |
| ArrowDown / ArrowUp | Ouvre sur le premier / dernier élément | Déplace le surlignage |
| Alt+ArrowDown | Ouvre sans surlignage | — |
| Enter | Laissé au formulaire | Sélectionne l'élément surligné |
| Escape | Efface le texte | Ferme et restaure le libellé sélectionné |
| Tab | — | Ferme ; sélectionne uniquement avec `autoSelectOnTab` |
| Space | Saisit un espace | Saisit un espace |

Le filtrage est insensible aux diacritiques et à la casse. Les éléments filtrés restent enregistrés mais ne rendent rien, et un groupe sans correspondance se masque. Pendant la composition IME, les touches et le filtrage attendent la fin de la composition. Le serveur rend le balisage select-only, et le premier effet client bascule vers la sémantique combobox.

### Popover search

Placez `Select.Input` à l'intérieur de `Select.Popover`, au-dessus de la liste, pour intégrer un champ de recherche dans le menu déroulant. Le trigger reste un contrôle select classique (placeholder, valeur ou chips). L'ouverture du popover focalise l'input, les flèches et Enter fonctionnent pendant la saisie, le champ démarre vide et s'efface à chaque fermeture, et les sélections ne le déplacent jamais. L'input possède `role="combobox"` tandis que le trigger conserve son libellé et sa valeur, Backspace dans le champ ne supprime pas les chips, et le focus revient au trigger à la fermeture. Dans le combobox en ligne, un clic n'importe où sur le contrôle (hors bouton ou input) focalise l'input et ouvre la liste. Stylisez le contrôle comme un seul conteneur arrondi, utilisez `--omniselect-anchor-width` pour la largeur du popover et mettez le champ de recherche en `position: sticky` ; les exemples montrent tout cela.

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

Définissez `multiple` pour sélectionner un tableau de valeurs. La liste reste ouverte après un choix, `Value` joint les libellés et `Value` expose aussi les éléments sélectionnés pour vous permettre de rendre des chips. Le pattern est le multiselectable listbox de l'APG : `aria-multiselectable` sur la liste et `aria-selected` sur chaque élément.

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
| `multiple` | `boolean` | `false` | Sélectionne un tableau de valeurs ; `closeOnSelect` vaut `false` par défaut. |
| `maxSelected` | `number` | — | Désactive les éléments restants une fois ce nombre atteint. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Annonces polies en live-region des ajouts et retraits ; surchargez le texte pour l'i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Ouvre | Bascule l'élément surligné et garde la liste ouverte |
| Shift+ArrowDown / Shift+ArrowUp | — | Déplace et ajoute l'élément à la sélection |
| Ctrl+A / Cmd+A | — | Sélectionne tous les éléments visibles (sans `maxSelected`) |
| Backspace | Supprime la dernière valeur quand l'input est vide (combobox) | Supprime la dernière valeur quand l'input est vide (combobox) |

### Forms

Définir `name` (ou `required`) ajoute un `<select>` natif visuellement masqué dans le Root, de sorte que la valeur participe à la soumission `<form>`, à `FormData`, à la validation par contraintes et à la réinitialisation du formulaire exactement comme un `NativeSelect`. Les valeurs multiples sont soumises sous forme d'entrées répétées.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Nom du champ et id du `<form>` propriétaire. |
| `required` | `boolean` | `false` | Bloque la soumission du formulaire tant que rien n'est sélectionné ; le trigger reçoit `data-invalid` et le focus. |
| `value` in FormData | keys | — | Chaque valeur est envoyée sous sa chaîne `itemToKey`. |

Avec `Select.Input`, une sélection vide l'input et garde la liste ouverte par défaut (`selectionBehavior="clear-input"`). La réinitialisation du formulaire restaure `defaultValue` (en mode contrôlé : elle appelle `onValueChange` avec cette valeur). Le remplissage automatique via le champ masqué associe les clés aux valeurs et ignore les clés inconnues.

### Async loading

`Select.LoadMore` est une sentinelle pour les données paginées. Placez-le en dernier dans `Select.List` ; il appelle `onLoadMore` lorsqu'il entre dans la zone visible (ou lorsque le clavier atteint le dernier élément) pendant que la liste est ouverte, `hasMore` vaut `true` et `isLoading` vaut `false`. La bibliothèque ne fait jamais de requête : vous gérez la requête, l'état de page et tout debounce.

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
| `onLoadMore` | `() => void` | — | Charge la page suivante. Nécessite une sentinelle `[data-part="load-more"]` en fin de liste. |
| `setLoadMore({ isLoading, hasMore })` | `(state) => void` | — | Signale l'état de la page ; bloque les requêtes en double pendant le chargement. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Une page est en cours de chargement. |
| `data-has-more` | LoadMore | D'autres pages existent. |
| `aria-busy` | List | Une page est en cours de chargement. |

Les requêtes en double sont bloquées tant que `isLoading` vaut `true`. Lorsqu'une page se termine et que la sentinelle reste visible (page courte), la page suivante se charge sans autre défilement. Les éléments s'ajoutent sans déplacer le surlignage, la position de défilement ni le focus. La liste reçoit `aria-busy` pendant le chargement, `Empty` attend la fin du chargement et une live region annonce la progression (surchargeable avec `messages.loading` et `messages.loaded`). Pour la recherche asynchrone, combinez `filter={false}` avec `onInputChange` et `LoadMore` ; les valeurs sélectionnées conservent leurs libellés grâce à `itemToString`.

### Notes

- Les éléments s'enregistrent tant que le popover est monté. Avant l'ouverture, une valeur sélectionnée n'a pas de libellé : passez `itemToString`, ou définissez `forceMount` sur `Popover` pour garder les éléments enregistrés (cela permet aussi au type-ahead de fonctionner fermé).
- `Popover` reste monté avec `data-state="closed"` jusqu'à la fin de son animation CSS de sortie ; animez-le donc en CSS pur.
- Escape et les clics extérieurs passent par la pile de couches partagée d'Overlay. Un Select dans un `Dialog` d'Overlay se ferme en premier avec Escape. Dans un Dialog modal, définissez `portal={false}` (ou faites un portail dans le contenu du dialogue), car un modal rend les autres enfants du body inertes (`inert`).
- `Clear` et `Indicator` ne doivent pas être dans `Trigger`, et `Item`, `Group` et `Empty` doivent être dans `List` ; les builds de développement avertissent dans le cas contraire.
- Les valeurs sont des chaînes. Les éléments résident dans le balisage et sont relus avec `refresh()` ; le popover se masque immédiatement à la fermeture et n'a donc pas d'animation de sortie.

## Status

`NativeSelect`, `Select` (simple, multiple, formulaires), la recherche combobox et le chargement asynchrone (`Select.LoadMore`) sont disponibles. Le paquet exporte également les types Overlay ci-dessous.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vanilla` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — règles d'installation et d'import pour Vanilla.

## License

MIT © Zealakit
