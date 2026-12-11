# Migration guide — omniselect 1.0.0 (engine, no overlay)

Omniselect `1.0.0-beta.3` hace flotar la lista sobre `@zealakit/ui-engine` (decisión X4) en lugar de los adaptadores publicados `@zealakit/overlay-*`. La API de componentes no cambia; cambiaron el peer, algunas reexportaciones y dos comportamientos.

## 1. Install the engine as a peer

```bash
npm i @zealakit/omniselect @zealakit/ui-engine @zealakit/omniselect-react
```

- `@zealakit/omniselect` y `@zealakit/ui-engine` son **peers** (`^1.0.0-beta.3`): instala `@zealakit/ui-engine` una vez por aplicación para que cada paquete Zealakit comparta una sola pila de capas y una sola región viva.
- **Elimina `@zealakit/overlay-*`** si omniselect era el único paquete que lo necesitaba. Ningún adaptador de omniselect depende ya de overlay, y no hay ningún `@zealakit/overlay` en el grafo.

## 2. Re-exports that moved

| Before | After |
| --- | --- |
| `DismissReason` reexportado desde `@zealakit/overlay-<fw>` | `SelectDismissReason` (las cuatro razones propias de omniselect). `DismissReason` sigue existiendo como un **alias obsoleto**, así que `import type { DismissReason }` sigue compilando |
| `Placement` reexportado desde overlay | `Placement` desde `@zealakit/ui-engine/position` (ruta de importación sin cambios para ti: el adaptador sigue reexportando el tipo) |
| Tipos `Animation*` | Siguen reexportándose donde existían, pero ninguna prop de omniselect los usa. La animación de salida es solo CSS |

## 3. Behaviour changes

- **Los ids generados** son `zealakit-omniselect-N` en lugar de `omniselect-N`. `aria-controls` y `aria-activedescendant` siguen apuntando a los elementos correctos.
- **Los anuncios** (modo multiple) pasan por la única región viva polite del engine en lugar de una región dentro de cada Select. El elemento `data-part="live-region"` se sigue renderizando pero está vacío y obsoleto; los mensajes ahora se limpian tras 7 s. Si aplicabas estilos o consultabas ese elemento, deja de hacerlo.
- **Escape y pulsaciones externas** se deciden por la pila de capas del engine. Un Escape cierra una capa — un Select dentro de un Dialog de overlay (cuando overlay también esté en el engine) se cierra primero, y una pulsación dentro del Dialog pero fuera del Select cierra solo el Select.
- **El plegado de acentos** ahora incluye la `đ` vietnamita en todas partes (filtro y typeahead), igual que en el resto de paquetes Zealakit: `"dau"` coincide con `"Đậu"`.

## 4. What did not change

- La superficie pública de componentes y props (`Select.Root/Control/Trigger/Value/Popover/List/Item/…`, `NativeSelect`).
- `closeOnSelect`, `openOnFocus`, `openOnInput`, `selectionBehavior`, `loop`, `matchWidth`, `portal`, `placement`, `offset` y el resto de props.
- Animación de salida solo CSS: el popover se oculta de forma síncrona cuando nada anima y espera a `animationend`/`transitionend` cuando algo sí anima.

## 5. Verify your app

1. `npm ls @zealakit/overlay` no imprime nada.
2. `npm ls @zealakit/ui-engine` imprime exactamente una copia.
3. Teclado: abre el Select, pulsa Escape una vez — solo se cierra el Select.
4. Lector de pantalla: añadir/quitar en multi-select se sigue anunciando una vez por cambio.
