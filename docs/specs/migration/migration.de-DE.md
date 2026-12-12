# Migration guide — omniselect 1.0.0 (engine, no overlay)

Omniselect `1.0.0-beta.3` lässt die Listbox auf `@zealakit/ui-engine` (Entscheidung X4) schweben statt auf den veröffentlichten `@zealakit/overlay-*`-Adaptern. Die Komponenten-API ist unverändert; Peer-Abhängigkeit, einige Re-Exports und zwei Verhaltensweisen haben sich geändert.

## 1. Install the engine as a peer

```bash
npm i @zealakit/omniselect @zealakit/ui-engine @zealakit/omniselect-react
```

- `@zealakit/omniselect` und `@zealakit/ui-engine` sind **Peers** (`^1.0.0-beta.3`): Installieren Sie `@zealakit/ui-engine` einmal pro App, damit jedes Zealakit-Paket einen gemeinsamen Layer-Stack und eine gemeinsame Live-Region nutzt.
- **Entfernen Sie `@zealakit/overlay-*`**, falls omniselect das einzige Paket war, das es benötigte. Kein omniselect-Adapter hängt mehr von overlay ab, und `@zealakit/overlay` existiert nicht mehr im Abhängigkeitsgraphen.

## 2. Re-exports that moved

| Before | After |
| --- | --- |
| `DismissReason` re-exportiert aus `@zealakit/overlay-<fw>` | `SelectDismissReason` (omniselects eigene vier Gründe). `DismissReason` existiert weiterhin als **veralteter Alias**, sodass `import type { DismissReason }` weiter kompiliert |
| `Placement` re-exportiert aus overlay | `Placement` aus `@zealakit/ui-engine/position` (unveränderter Importpfad für Sie: der Adapter re-exportiert den Typ weiterhin) |
| `Animation*`-Typen | Weiterhin dort re-exportiert, wo sie existierten, aber kein omniselect-Prop verwendet sie. Die Exit-Animation ist rein CSS-basiert |

## 3. Behaviour changes

- **Generierte IDs** heißen `zealakit-omniselect-N` statt `omniselect-N`. `aria-controls` und `aria-activedescendant` verweisen weiterhin auf die richtigen Elemente.
- **Ankündigungen** (Multiple-Modus) laufen über die eine polite Live-Region der Engine statt über eine Region in jedem Select. Das Element `data-part="live-region"` wird weiterhin gerendert, ist aber leer und veraltet; Nachrichten werden jetzt nach 7 s geleert. Wenn Sie dieses Element gestylt oder abgefragt haben, entfernen Sie das.
- **Escape und Außenklicks** werden vom Layer-Stack der Engine entschieden. Ein Escape schließt einen Layer — ein Select in einem overlay-Dialog (sobald overlay ebenfalls auf der Engine läuft) schließt zuerst, und ein Klick innerhalb des Dialogs aber außerhalb des Select schließt nur das Select.
- **Akzentfaltung (Accent Folding)** schließt nun überall das vietnamesische `đ` ein (Filter und Typeahead), passend zu allen anderen Zealakit-Paketen: `"dau"` findet `"Đậu"`.

## 4. What did not change

- Die öffentliche Komponenten- und Prop-Oberfläche (`Select.Root/Control/Trigger/Value/Popover/List/Item/…`, `NativeSelect`).
- `closeOnSelect`, `openOnFocus`, `openOnInput`, `selectionBehavior`, `loop`, `matchWidth`, `portal`, `placement`, `offset` und die übrigen Props.
- Reine CSS-Exit-Animation: Das Popover wird synchron ausgeblendet, wenn nichts animiert, und wartet auf `animationend`/`transitionend`, wenn eine Animation läuft.

## 5. Verify your app

1. `npm ls @zealakit/overlay` gibt nichts aus.
2. `npm ls @zealakit/ui-engine` gibt genau eine Kopie aus.
3. Tastatur: Select öffnen, einmal Escape drücken — nur das Select schließt.
4. Screenreader: Hinzufügen/Entfernen im Multi-Select wird weiterhin einmal pro Änderung angesagt.
