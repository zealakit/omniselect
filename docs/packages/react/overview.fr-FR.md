# @zealakit/omniselect-react

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Select et Combobox headless pour React. Vous gardez le contrôle total du style visuel.

Stylisez les parties avec votre propre CSS et les attributs d'état `data-*`. Omniselect ne fournit ni CSS, ni icônes, ni animations.

> **Note**
> Omniselect est un ensemble ciblé de primitives headless pour Select et Combobox, construit sur Zealakit Overlay. Il ne fournit aucun CSS et ne rend aucun balisage stylisé, vous gardez donc le contrôle total du rendu visuel. La virtualisation, les options créables et les composants de tags intégrés ne sont pas implémentés.
>
> Omniselect ne remplace pas une bibliothèque UI complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives de sélection accessibles sans adopter un gros kit, ou lorsque le select de votre bibliothèque actuelle est difficile à restyler.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-react @zealakit/ui-engine
```

Dépendances peer : `@zealakit/omniselect` et `@zealakit/ui-engine` (plus le peer du framework le cas échéant). ESM uniquement.

## NativeSelect

Un `<select>` sémantique avec un label lié, des valeurs objets et le comportement natif des formulaires. Importez-le depuis le point d'entrée `/native` pour ne pas inclure Overlay dans votre bundle.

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
| `value` | `T \| null` (`T[]` with `multiple`) | — | Valeur contrôlée. |
| `defaultValue` | same | `null` (`[]`) | Valeur initiale en mode non contrôlé. |
| `onValueChange` | `(value) => void` | — | Appelée à chaque changement utilisateur et lors de la réinitialisation du formulaire. |
| `multiple` | `boolean` | `false` | Sélectionne un tableau plutôt qu'une seule valeur. |
| `itemToKey` | `(value: T) => string` | `String` | Associe une valeur à `<option value>` et à la valeur soumise par le formulaire. |
| `name`, `form`, `required`, `disabled`, `autoComplete` | native | — | Transmises au `<select>`. |
| `invalid` | `boolean` | `false` | Marque le champ comme invalide depuis l'extérieur, par exemple une erreur d'une bibliothèque de formulaires : définit `data-invalid` et `aria-invalid`. N'est pas effacé lors d'un changement. |
| `children` | `ReactNode` | — | Les parties. Root ne rend aucun élément. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | aucun | Gère la valeur, les props de formulaire et la collection d'options. |
| `Label` | `label` | Lié au contrôle. |
| `Control` | `select` | Le seul élément focalisable. Les autres props sont transmises. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled` ; le désactiver désactive ses options. |
| `Indicator` | `span` | Emplacement décoratif, `aria-hidden`. |

### Placeholder

Rendez une option dont la valeur est `null` pour l'état vide. Sa clé est `""` et le contrôle reçoit `data-placeholder` tant qu'elle est sélectionnée.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | État désactivé. |
| `data-required` | Control, Label | Le champ est obligatoire. |
| `data-invalid` | Control | Défini après l'événement `invalid` du navigateur, effacé lors d'un changement. |
| `data-placeholder` | Control | Une valeur unique est vide. |

## Select

Un select personnalisé avec un popover flottant, construit sur Overlay. Il suit le motif WAI-ARIA select-only combobox : le focus reste sur le déclencheur et l'élément surligné est annoncé via `aria-activedescendant`. Importez-le depuis le point d'entrée `/select`.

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
| `value` | `T \| null` | — | Valeur sélectionnée. Contrôlée lorsqu'elle est définie. |
| `defaultValue` | `T \| null` | `null` | Valeur initiale en mode non contrôlé. |
| `onValueChange` | `(value: T \| null) => void` | — | Appelée lorsque la valeur change. |
| `open` | `boolean` | — | État d'ouverture contrôlé. |
| `defaultOpen` | `boolean` | `false` | État d'ouverture initial. |
| `onOpenChange` | `(open, reason) => void` | — | Appelée avec le nouvel état et une raison : `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` ou `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | Associe une valeur à une clé textuelle stable. Par défaut `String`. |
| `itemToString` | `(value: T) => string` | `String` | Libellé pour une valeur sélectionnée dont l'élément n'est pas monté. |
| `disabled`, `required` | `boolean` | `false` | Empêche l'ouverture et la sélection. |
| `invalid` | `boolean` | `false` | Marque le champ comme invalide depuis l'extérieur, par exemple une erreur d'une bibliothèque de formulaires : définit `data-invalid` et `aria-invalid`. N'est pas effacé lors d'un changement. |
| `closeOnSelect` | `boolean` | `true` | Fermer après une sélection. |
| `allowsEmptyCollection` | `boolean` | `true` | Si `false`, le popover ne s'ouvre pas lorsqu'il n'y a rien à afficher. |
| `loop` | `boolean` | `false` | Boucle la navigation clavier aux extrémités. |
| `placement` | `Placement` | `"bottom-start"` | Position préférée du popover. |
| `offset` | `number` | `4` | Écart entre l'ancre et le popover, en pixels. |
| `matchWidth` | `boolean` | `true` | Définit `--omniselect-anchor-width` sur le popover. |
| `portal` | `boolean \| Element` | `true` | `true` utilise un portail vers `document.body`, un élément utilise un portail vers celui-ci, `false` rend sur place. |
| `children` | `ReactNode` | — | Les parties. Root ne rend aucun élément. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | aucun | État, identifiants et collection d'options. |
| `Label` | `span` | Nom accessible, référencé par le déclencheur. |
| `Control` | `div` | Regroupe le déclencheur et le bouton d'effacement ; le popover s'ancre dessus. |
| `Trigger` | `button` | `role="combobox"` ; bascule le popover et gère le clavier. |
| `Value` | `span` | Libellé sélectionné ou placeholder. |
| `Clear` | `button` | Réinitialise la sélection. Placez-le à côté du déclencheur. |
| `Indicator` | `span` | Icône décorative, `aria-hidden`. |
| `Popover` | `div` | Surface flottante avec flip et shift, fermée par Escape et clic extérieur. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"` étiqueté par son label ; `disabled` se propage en cascade. |
| `Item` | `div` | `role="option"` ; accepte `value`, `disabled`, `textValue`. |
| `ItemIndicator` | `span` | Rendu uniquement lorsque son élément est sélectionné. |
| `Empty` | `div` | Rendu lorsqu'il n'y a rien à afficher. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | Conserve le popover dans le DOM (masqué) lorsqu'il est fermé. |
| `Value` `placeholder` | `string` | — | Affiché lorsque rien n'est sélectionné. |
| `Clear` `label` | `string` | `"Clear selection"` | Nom accessible du bouton Clear. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | Valeur de l'option ; le déclencheur affiche son texte. Texte utilisé pour Value et la saisie prédictive. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Ouvre sur l'élément sélectionné, le premier ou le dernier | Déplace la surbrillance |
| Home / End | Ouvre sur le premier / dernier élément | Va au premier / dernier élément |
| PageDown / PageUp | — | Déplace de dix éléments |
| Enter / Space | Ouvre | Sélectionne l'élément surligné |
| Alt+ArrowUp | — | Sélectionne l'élément surligné et ferme |
| Tab | — | Sélectionne l'élément surligné, ferme et passe le focus |
| Escape | — | Ferme et rend le focus au déclencheur |
| Caractères imprimables | Sélectionne l'élément correspondant | Surligne l'élément correspondant |
| Backspace / Delete | Efface, lorsqu'un `Clear` est monté | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` ou `closed`. |
| `data-placeholder` | Trigger, Value | Rien n'est sélectionné. |
| `data-highlighted` | Item | Surbrillance clavier ou pointeur. |
| `data-selected`, `data-state` | Item | Sélectionné (`checked`) ou non. |
| `data-disabled` | Root parts, Item, Group | État désactivé. |
| `data-side`, `data-align` | Popover | Positionnement résolu. |
| `--omniselect-anchor-width` | Popover | Largeur du contrôle, pour `matchWidth`. |
| `--omniselect-available-height` | Popover | Espace disponible du côté du popover. |

### Combobox

Ajoutez `Select.Input` pour transformer Select en combobox avec recherche (motif WAI-ARIA editable combobox avec list autocomplete). Le champ de saisie prend `role="combobox"` et garde le focus ; le déclencheur devient un simple bouton étiqueté par `triggerLabel`. Les éléments sont filtrés à mesure que l'utilisateur saisit.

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
| `inputValue`, `defaultInputValue` | `string` | `""` | Texte de recherche. Contrôlé lorsque `inputValue` est défini. |
| `onInputChange` | `(text, reason) => void` | — | Raison : `input`, `select`, `clear`, `close` ou `reset`. |
| `filter` | `FilterFn \| false` | contains | Fonction personnalisée `(item, query) => boolean`, ou `false` pour filtrer à l'extérieur (recherche asynchrone). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Ouvre lorsque le champ reçoit le focus ou pendant la saisie. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Ce que le champ affiche après une sélection. |
| `restoreOnBlur` | `boolean` | `true` | Remet le libellé sélectionné lorsque le champ perd le focus. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Surligne la première correspondance pendant la saisie ; sélectionne la surbrillance avec Tab. |
| `triggerLabel` | `string` | `"Show options"` | Nom accessible du déclencheur en mode combobox. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Saisie | Modifie le texte et ouvre la liste | Filtre les éléments |
| ArrowDown / ArrowUp | Ouvre sur le premier / dernier élément | Déplace la surbrillance |
| Alt+ArrowDown | Ouvre sans surbrillance | — |
| Enter | Laissé au formulaire | Sélectionne l'élément surligné |
| Escape | Efface le texte | Ferme et restaure le libellé sélectionné |
| Tab | — | Ferme ; sélectionne uniquement avec `autoSelectOnTab` |
| Space | Saisit un espace | Saisit un espace |

Le filtrage est insensible aux diacritiques et à la casse. Les éléments filtrés restent enregistrés mais ne rendent rien, et un groupe sans correspondance se masque. Pendant la composition IME, les touches et le filtrage attendent la fin de la composition. Le serveur rend le balisage select-only, et le premier effet côté client bascule vers la sémantique combobox.

### Popover search

Placez `Select.Input` à l'intérieur de `Select.Popover`, au-dessus de la liste, pour intégrer un champ de recherche dans le menu déroulant. Le déclencheur reste un contrôle select classique (placeholder, valeur ou puces). L'ouverture du popover place le focus sur le champ, les flèches et Enter fonctionnent pendant la saisie, le champ démarre vide et se réinitialise à chaque fermeture, et les sélections ne le déplacent jamais. Le champ possède `role="combobox"` tandis que le déclencheur conserve son libellé et sa valeur, Backspace dans le champ ne supprime pas les puces, et le focus revient au déclencheur à la fermeture. Dans le combobox en ligne, un clic n'importe où sur le contrôle (hors bouton ou champ) place le focus sur le champ et ouvre la liste. Stylisez le contrôle comme un conteneur arrondi unique, utilisez `--omniselect-anchor-width` pour la largeur du popover et donnez `position: sticky` au champ de recherche ; les exemples montrent tout cela.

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

Définissez `multiple` pour sélectionner un tableau de valeurs. La liste reste ouverte après une sélection, `Value` joint les libellés et expose également les éléments sélectionnés pour vous permettre de rendre des puces. Le motif est la listbox multisélectionnable d'APG : `aria-multiselectable` sur la liste et `aria-selected` sur chaque élément.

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
| `multiple` | `boolean` | `false` | Sélectionne un tableau de valeurs ; `closeOnSelect` vaut `false` par défaut. |
| `maxSelected` | `number` | — | Désactive les éléments restants une fois ce nombre atteint. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Annonces polies en région live des ajouts et retraits ; surchargez le texte pour l'i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Ouvre | Bascule l'élément surligné et reste ouvert |
| Shift+ArrowDown / Shift+ArrowUp | — | Déplace et ajoute l'élément à la sélection |
| Ctrl+A / Cmd+A | — | Sélectionne tous les éléments visibles (sans `maxSelected`) |
| Backspace | Supprime la dernière valeur lorsque le champ est vide (combobox) | Supprime la dernière valeur lorsque le champ est vide (combobox) |

### Forms

Définir `name` (ou `required`) ajoute un `<select>` natif visuellement masqué dans Root, afin que la valeur participe à la soumission `<form>`, à `FormData`, à la validation par contraintes et à la réinitialisation du formulaire exactement comme un `NativeSelect`. Les valeurs multiples sont soumises sous forme d'entrées répétées.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Nom du champ et id du `<form>` propriétaire. |
| `required` | `boolean` | `false` | Bloque la soumission du formulaire tant que rien n'est sélectionné ; le déclencheur reçoit `data-invalid` et le focus. |
| `value` in FormData | keys | — | Chaque valeur est envoyée sous forme de chaîne `itemToKey`. |

Avec `Select.Input`, une sélection vide le champ et garde la liste ouverte par défaut (`selectionBehavior="clear-input"`). La réinitialisation du formulaire restaure `defaultValue` (en mode contrôlé, elle appelle `onValueChange` avec cette valeur). Le remplissage automatique via le champ masqué associe les clés aux valeurs et ignore les clés inconnues.

### Async loading

`Select.LoadMore` est une sentinelle pour les données paginées. Placez-la en dernier dans `Select.List` ; elle appelle `onLoadMore` lorsqu'elle entre dans la vue au défilement (ou lorsque le clavier atteint le dernier élément) pendant que la liste est ouverte, `hasMore` vaut `true` et `isLoading` vaut `false`. La bibliothèque n'effectue jamais de requête : vous gérez la requête, l'état de pagination et tout debouncing.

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
| `isLoading` | `boolean` | **required** | Une page est en cours de récupération. |
| `hasMore` | `boolean` | **required** | D'autres pages existent. |
| `onLoadMore` | `() => void` | **required** | Récupère la page suivante. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | Distance de préchargement autour du conteneur de défilement. |
| `...div props` | — | — | Transmises à la sentinelle, qui porte `aria-hidden`. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Une page est en cours de chargement. |
| `data-has-more` | LoadMore | D'autres pages existent. |
| `aria-busy` | List | Une page est en cours de chargement. |

Les requêtes en double sont bloquées tant que `isLoading` vaut `true`. Lorsqu'une page se termine et que la sentinelle est toujours visible (une page courte), la page suivante se charge sans autre défilement. Les éléments sont ajoutés sans déplacer la surbrillance, la position de défilement ni le focus. La liste reçoit `aria-busy` pendant le chargement, `Empty` attend la fin du chargement et une région live annonce la progression (surchargeable avec `messages.loading` et `messages.loaded`). Pour la recherche asynchrone, combinez `filter={false}` avec `onInputChange` et `LoadMore` ; les valeurs sélectionnées conservent leurs libellés via `itemToString`.

### Notes

- Les éléments s'enregistrent tant que le popover est monté. Avant l'ouverture, une valeur sélectionnée n'a pas de libellé : passez `itemToString`, ou définissez `forceMount` sur `Popover` pour garder les éléments enregistrés (cela permet aussi à la saisie prédictive de fonctionner lorsque c'est fermé).
- `Popover` reste monté avec `data-state="closed"` jusqu'à la fin de son animation CSS de sortie, animez-le donc en pur CSS.
- Escape et les clics extérieurs passent par la pile de couches partagée d'Overlay. Un Select dans un `Dialog` Overlay se ferme en premier avec Escape. Dans un Dialog modal, définissez `portal={false}` (ou utilisez un portail dans le contenu du dialogue), car un modal marque les autres enfants de body comme inert.
- `Clear` et `Indicator` ne doivent pas se trouver dans `Trigger`, et `Item`, `Group` et `Empty` doivent se trouver dans `List` ; les builds de développement avertissent dans le cas contraire.

## Status

`NativeSelect`, `Select` (sélection unique, multiple, formulaires), recherche combobox et chargement asynchrone (`Select.LoadMore`) sont disponibles. Le paquet exporte également les types Overlay ci-dessous.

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

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — règles d'installation et d'import pour React.

## License

MIT © Zealakit
