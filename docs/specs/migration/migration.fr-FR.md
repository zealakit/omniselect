# Migration guide — omniselect 1.0.0 (engine, no overlay)

Omniselect `1.0.0-beta.3` fait flotter la liste sur `@zealakit/ui-engine` (décision X4) au lieu des adaptateurs publiés `@zealakit/overlay-*`. L'API des composants reste inchangée ; la dépendance peer, quelques ré-exports et deux comportements ont changé.

## 1. Install the engine as a peer

```bash
npm i @zealakit/omniselect @zealakit/ui-engine @zealakit/omniselect-react
```

- `@zealakit/omniselect` et `@zealakit/ui-engine` sont des **peers** (`^1.0.0-beta.3`) : installez `@zealakit/ui-engine` une fois par application afin que chaque paquet Zealakit partage une seule pile de couches et une seule région live.
- **Supprimez `@zealakit/overlay-*`** si omniselect était le seul paquet qui en avait besoin. Plus aucun adaptateur omniselect ne dépend d'overlay et `@zealakit/overlay` n'apparaît plus dans le graphe.

## 2. Re-exports that moved

| Before | After |
| --- | --- |
| `DismissReason` ré-exporté depuis `@zealakit/overlay-<fw>` | `SelectDismissReason` (les quatre raisons propres à omniselect). `DismissReason` existe toujours comme **alias déprécié**, donc `import type { DismissReason }` continue de compiler |
| `Placement` ré-exporté depuis overlay | `Placement` depuis `@zealakit/ui-engine/position` (chemin d'import inchangé pour vous : l'adaptateur continue de ré-exporter le type) |
| Types `Animation*` | Toujours ré-exportés là où ils existaient, mais aucune prop d'omniselect ne les utilise. L'animation de sortie est uniquement en CSS |

## 3. Behaviour changes

- **Les identifiants générés** sont `zealakit-omniselect-N` au lieu de `omniselect-N`. `aria-controls` et `aria-activedescendant` pointent toujours vers les bons éléments.
- **Les annonces** (mode multiple) passent par l'unique région live polite de l'engine au lieu d'une région dans chaque Select. L'élément `data-part="live-region"` est toujours rendu mais reste vide et déprécié ; les messages sont désormais effacés après 7 s. Si vous styliez ou requêtiez cet élément, arrêtez.
- **Escape et clics extérieurs** sont décidés par la pile de couches de l'engine. Un Escape ferme une couche — un Select dans un Dialog d'overlay (une fois overlay aussi sur l'engine) se ferme en premier, et un clic dans le Dialog mais hors du Select ferme uniquement le Select.
- **Le pliage des accents** inclut désormais le `đ` vietnamien partout (filtre et typeahead), comme tous les autres paquets Zealakit : `"dau"` correspond à `"Đậu"`.

## 4. What did not change

- La surface publique des composants et props (`Select.Root/Control/Trigger/Value/Popover/List/Item/…`, `NativeSelect`).
- `closeOnSelect`, `openOnFocus`, `openOnInput`, `selectionBehavior`, `loop`, `matchWidth`, `portal`, `placement`, `offset` et le reste des props.
- Animation de sortie uniquement CSS : le popover est masqué de façon synchrone quand rien n'anime et attend `animationend`/`transitionend` quand une animation est active.

## 5. Verify your app

1. `npm ls @zealakit/overlay` n'affiche rien.
2. `npm ls @zealakit/ui-engine` affiche exactement une copie.
3. Clavier : ouvrez le Select, appuyez une fois sur Escape — seul le Select se ferme.
4. Lecteur d'écran : l'ajout/suppression en multi-select reste annoncé une fois par changement.
