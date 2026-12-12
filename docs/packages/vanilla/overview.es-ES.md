# @zealakit/omniselect-vanilla

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Select y Combobox headless para JavaScript y TypeScript vanilla. Tú controlas el estilo visual.

Estiliza las partes con tu propio CSS y los atributos de estado `data-*`. Omniselect no incluye CSS, iconos ni animaciones.

> **Note**
> Omniselect es un conjunto enfocado de primitivas headless para Select y Combobox, construido sobre Zealakit Overlay. No incluye CSS ni renderiza marcado con estilos, así que mantienes el control total de lo visual. La virtualización, las opciones creables y los componentes de etiquetas integrados no están implementados.
>
> Omniselect no sustituye a una biblioteca de UI completa ni a un sistema de diseño. Úsalo cuando necesites primitivas de selección accesibles sin adoptar un kit grande, o cuando el select de tu biblioteca actual sea difícil de reestilizar.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vanilla @zealakit/ui-engine
```

Dependencias peer: `@zealakit/omniselect` y `@zealakit/ui-engine` (además de la dependencia peer del framework si aplica). Solo ESM.

## NativeSelect

Un `<select>` semántico con una etiqueta vinculada, valores de objeto y comportamiento nativo de formulario. Impórtalo desde el punto de entrada `/native` para dejar Overlay fuera de tu bundle.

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
| elemento raíz | cualquiera | Contiene el `<select>`. Puede ser el propio `<select>`. |
| `label` | `label` | Vinculado al select con `for`. |
| `[data-part="indicator"]` | cualquiera | Ranura decorativa, se establece en `aria-hidden`. |

### Props

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `onValueChange` | `(value: string \| string[]) => void` | — | Se llama en cada cambio del usuario y al restablecer el formulario. |

`createNativeSelect(root, options)` devuelve un handle.

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| string[]` | Clave actual, o un array de claves cuando `multiple`. |
| `setValue(value)` | `void` | Seleccionar por clave. No llama a `onValueChange`. |
| `setInvalid(invalid)` | `void` | Marcar el campo como inválido (`data-invalid`, `aria-invalid`). |
| `refresh()` | `void` | Volver a leer `disabled`, `required` y la selección. |
| `destroy()` | `void` | Eliminar listeners. |

### Placeholder

Añade `selected` (y normalmente `disabled`) a la opción de marcador de posición con un `value` vacío. De lo contrario, los navegadores eligen la primera opción habilitada. El control recibe `data-placeholder` mientras está seleccionada.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | Estado deshabilitado. |
| `data-required` | Control, Label | El campo es obligatorio. |
| `data-invalid` | Control | Se establece tras el evento `invalid` del navegador y se limpia al cambiar. |
| `data-placeholder` | Control | Un valor único está vacío. |

## Select

Un select personalizado con un popover flotante, construido sobre Overlay. Usa el patrón WAI-ARIA select-only combobox: el foco permanece en el trigger y el elemento resaltado se anuncia mediante `aria-activedescendant`. Impórtalo desde el punto de entrada `/select`.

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
| `[data-part="trigger"]` | `button` | **Obligatorio.** Trigger enfocable. |
| `[data-part="popover"]` | cualquiera | **Obligatorio.** Superficie flotante. |
| `[data-part="list"]` | cualquiera | **Obligatorio.** Dentro del popover. |
| `[data-part="item"]` | cualquiera | `data-value` es la clave; `data-disabled` lo deshabilita. |
| `label`, `control`, `value`, `clear`, `indicator`, `group`, `group-label`, `item-indicator`, `empty` | cualquiera | Partes opcionales, encontradas por `data-part`. |

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string \| null` | `null` | Valor inicial cuando no es controlado. |
| `onValueChange` | `(value: string \| null) => void` | — | Se llama cuando cambia el valor. |
| `defaultOpen` | `boolean` | `false` | Estado inicial de apertura. |
| `onOpenChange` | `(open, reason) => void` | — | Se llama con el nuevo estado y una razón: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` o `imperative`. |
| `disabled`, `required` | `boolean` | `false` | Impide abrir y seleccionar. |
| `closeOnSelect` | `boolean` | `true` | Cerrar tras elegir una opción. |
| `allowsEmptyCollection` | `boolean` | `true` | Cuando es `false`, el popover no se abre si no hay nada que mostrar. |
| `loop` | `boolean` | `false` | Envuelve la navegación por teclado en los extremos. |
| `placement`, `offset`, `matchWidth` | native | see below | Ubicación preferida del popover. |
| `portal` | `Element \| null` | `document.body` | `true` hace portal a `document.body`, un elemento hace portal ahí, `false` renderiza en su lugar. |
| `clearLabel` | `string` | `"Clear selection"` | Nombre accesible del botón Clear. |

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | `string \| null` | Clave seleccionada. |
| `setValue(value)` | `void` | Seleccionar por clave. No llama a `onValueChange`. |
| `setInvalid(invalid)` | `void` | Marcar el campo como inválido (`data-invalid`, `aria-invalid`). |
| `open()`, `close()` | `void` | Cambiar visibilidad. |
| `refresh()` | `void` | Volver a leer los elementos tras cambiar el marcado. |
| `destroy()` | `void` | Eliminar listeners y el overlay. |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Abre en el elemento seleccionado, primero o último | Mueve el resaltado |
| Home / End | Abre en el primer / último elemento | Mueve al primer / último elemento |
| PageDown / PageUp | — | Mueve diez elementos |
| Enter / Space | Abre | Selecciona el elemento resaltado |
| Alt+ArrowUp | — | Selecciona el elemento resaltado y cierra |
| Tab | — | Selecciona el elemento resaltado, cierra y avanza el foco |
| Escape | — | Cierra y devuelve el foco al trigger |
| Caracteres imprimibles | Selecciona el elemento coincidente | Resalta el elemento coincidente |
| Backspace / Delete | Limpia cuando hay un `Clear` montado | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` o `closed`. |
| `data-placeholder` | Trigger, Value | No hay nada seleccionado. |
| `data-highlighted` | Item | Resaltado por teclado o puntero. |
| `data-selected`, `data-state` | Item | Seleccionado (`checked`) o no. |
| `data-disabled` | Partes raíz, Item, Group | Estado deshabilitado. |
| `data-side`, `data-align` | Popover | Ubicación resuelta. |
| `--omniselect-anchor-width` | Popover | Ancho del control, para `matchWidth`. |
| `--omniselect-available-height` | Popover | Espacio restante en el lado del popover. |

### Combobox

Añade `Select.Input` para convertir el Select en un combobox buscable (combobox editable WAI-ARIA con autocompletado de lista). El input toma `role="combobox"` y mantiene el foco; el trigger pasa a ser un botón normal etiquetado por `triggerLabel`. Los elementos se filtran mientras el usuario escribe.

```html
<div data-part="control">
  <input data-part="input" type="text" placeholder="Search fruit" />
  <button data-part="trigger" type="button">▾</button>
</div>
```

### Combobox props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inputValue`, `defaultInputValue` | `string` | `""` | Texto de búsqueda. Controlado cuando `inputValue` está definido. |
| `onInputChange` | `(text, reason) => void` | — | Razón: `input`, `select`, `clear`, `close` o `reset`. |
| `filter` | `FilterFn \| false` | contains | Función personalizada `(item, query) => boolean`, o `false` para filtrar externamente (búsqueda asíncrona). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Abrir cuando el input recibe foco o al escribir. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Qué muestra el input tras una selección. |
| `restoreOnBlur` | `boolean` | `true` | Restaura la etiqueta seleccionada cuando el input pierde el foco. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Resalta la primera coincidencia al escribir; selecciona el resaltado con Tab. |
| `triggerLabel` | `string` | `"Show options"` | Nombre accesible del trigger en modo combobox. |

### Combobox keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Escribir | Edita el texto y abre la lista | Filtra los elementos |
| ArrowDown / ArrowUp | Abre en el primer / último elemento | Mueve el resaltado |
| Alt+ArrowDown | Abre sin resaltado | — |
| Enter | Se deja al formulario | Selecciona el elemento resaltado |
| Escape | Limpia el texto | Cierra y restaura la etiqueta seleccionada |
| Tab | — | Cierra; selecciona solo con `autoSelectOnTab` |
| Space | Escribe un espacio | Escribe un espacio |

El filtrado no distingue acentos ni mayúsculas. Los elementos filtrados permanecen registrados pero no renderizan nada, y un grupo sin coincidencias se oculta. Durante la composición IME, las teclas y el filtrado esperan a que termine la composición. El servidor renderiza el marcado select-only y el primer efecto en el cliente cambia a la semántica combobox.

### Popover search

Coloca `Select.Input` dentro de `Select.Popover`, encima de la lista, para tener un cuadro de búsqueda incrustado en el desplegable. El trigger sigue siendo un control select normal (marcador de posición, valor o chips). Abrir el popover enfoca el input, las flechas y Enter funcionan al escribir, el cuadro empieza vacío y se limpia en cada cierre, y las selecciones nunca lo desplazan. El input posee `role="combobox"` mientras el trigger conserva su etiqueta y valor, Backspace en el cuadro no elimina chips y el foco vuelve al trigger al cerrar. En el combobox en línea, pulsar en cualquier lugar del control (no en un botón ni en el input) enfoca el input y abre la lista. Estiliza el control como un contenedor redondeado único, usa `--omniselect-anchor-width` para el ancho del popover y haz el cuadro de búsqueda `position: sticky`; los ejemplos muestran todo esto.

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

Establece `multiple` para seleccionar un array de valores. La lista permanece abierta tras una selección, `Value` une las etiquetas y `Value` también expone los elementos seleccionados para que puedas renderizar chips. El patrón es el listbox multiseleccionable de APG: `aria-multiselectable` en la lista y `aria-selected` en cada elemento.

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
| `multiple` | `boolean` | `false` | Selecciona un array de valores; `closeOnSelect` es `false` por defecto. |
| `maxSelected` | `number` | — | Deshabilita los elementos restantes una vez seleccionados esta cantidad. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Anuncios corteses en live-region de adiciones y eliminaciones; sobrescribe el texto para i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Abre | Alterna el elemento resaltado y mantiene la lista abierta |
| Shift+ArrowDown / Shift+ArrowUp | — | Mueve y añade el elemento a la selección |
| Ctrl+A / Cmd+A | — | Selecciona todos los elementos visibles (sin `maxSelected`) |
| Backspace | Elimina el último valor cuando el input está vacío (combobox) | Elimina el último valor cuando el input está vacío (combobox) |

### Forms

Establecer `name` (o `required`) añade un `<select>` nativo oculto visualmente dentro del Root, de modo que el valor participa en el envío de `<form>`, `FormData`, validación de restricciones y restablecimiento de formulario exactamente igual que un `NativeSelect`. Los valores múltiples se envían como entradas repetidas.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Nombre del campo e id del `<form>` propietario. |
| `required` | `boolean` | `false` | Bloquea el envío del formulario mientras no haya nada seleccionado; el trigger recibe `data-invalid` y foco. |
| `value` in FormData | keys | — | Cada valor se envía como su cadena `itemToKey`. |

Con `Select.Input`, una selección limpia el input y mantiene la lista abierta por defecto (`selectionBehavior="clear-input"`). El restablecimiento del formulario restaura `defaultValue` (en modo controlado: llama a `onValueChange` con él). El autocompletado mediante el campo oculto mapea claves de vuelta a valores e ignora claves desconocidas.

### Async loading

`Select.LoadMore` es un centinela para datos paginados. Ponlo al final dentro de `Select.List`; llama a `onLoadMore` cuando entra en la vista al desplazarse (o cuando el teclado llega al último elemento) mientras la lista está abierta, `hasMore` es `true` e `isLoading` es `false`. La biblioteca nunca realiza peticiones: tú gestionas la petición, el estado de página y cualquier debounce.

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
| `onLoadMore` | `() => void` | — | Obtener la siguiente página. Necesita un centinela `[data-part="load-more"]` al final de la lista. |
| `setLoadMore({ isLoading, hasMore })` | `(state) => void` | — | Informar del estado de la página; bloquea peticiones duplicadas mientras carga. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Se está cargando una página. |
| `data-has-more` | LoadMore | Existen más páginas. |
| `aria-busy` | List | Se está cargando una página. |

Las peticiones duplicadas se bloquean mientras `isLoading` sea `true`. Cuando una página termina y el centinela sigue visible (una página corta), la siguiente página se carga sin otro desplazamiento. Los elementos se añaden sin mover el resaltado, la posición de desplazamiento ni el foco. La lista recibe `aria-busy` mientras carga, `Empty` espera a que termine la carga y una live region anuncia el progreso (sobrescribible con `messages.loading` y `messages.loaded`). Para búsqueda asíncrona, combina `filter={false}` con `onInputChange` y `LoadMore`; los valores seleccionados mantienen sus etiquetas mediante `itemToString`.

### Notes

- Los elementos se registran mientras el popover está montado. Hasta que se abre, un valor seleccionado no tiene etiqueta: pasa `itemToString`, o establece `forceMount` en `Popover` para mantener los elementos registrados (esto también permite que type-ahead funcione cuando está cerrado).
- `Popover` permanece montado con `data-state="closed"` hasta que termina su animación CSS de salida, así que anima con CSS plano.
- Escape y los clics externos pasan por la pila de capas compartida de Overlay. Un Select dentro de un `Dialog` de Overlay se cierra primero con Escape. Dentro de un Dialog modal, establece `portal={false}` (o haz portal dentro del contenido del diálogo), porque un modal marca como inertes los demás hijos del body.
- `Clear` e `Indicator` no deben colocarse dentro de `Trigger`, y `Item`, `Group` y `Empty` deben colocarse dentro de `List`; las compilaciones de desarrollo avisan en caso contrario.
- Los valores son cadenas. Los elementos viven en el marcado y se vuelven a leer con `refresh()`; el popover se oculta inmediatamente al cerrar, por lo que no tiene animación de salida.

## Status

`NativeSelect`, `Select` (simple, múltiple, formularios), búsqueda combobox y carga asíncrona (`Select.LoadMore`) están disponibles. El paquete también exporta los tipos de Overlay siguientes.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vanilla` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — reglas de instalación e importación para Vanilla.

## License

MIT © Zealakit
