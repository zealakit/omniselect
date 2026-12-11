# @zealakit/omniselect-vue

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Select y Combobox headless para Vue. Tú controlas el estilo visual.

Estiliza las partes con tu propio CSS y atributos de estado `data-*`. Omniselect no incluye CSS, iconos ni animaciones.

> **Note**
> Omniselect es un conjunto enfocado de primitivas headless para Select y Combobox, construido sobre Zealakit Overlay. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total del diseño visual. La virtualización, las opciones creables y los componentes de etiquetas integrados no están implementados.
>
> Omniselect no sustituye a una librería de UI completa ni a un sistema de diseño. Úsalo cuando necesites primitivas de selección accesibles sin adoptar un kit grande, o cuando el select de tu librería actual sea difícil de reestilizar.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/omniselect-vue @zealakit/ui-engine
```

Dependencias peer: `@zealakit/omniselect` y `@zealakit/ui-engine` (además de la dependencia peer del framework si aplica). Solo ESM.

## NativeSelect

Un `<select>` semántico con etiqueta vinculada, valores de objeto y comportamiento nativo de formulario. Impórtalo desde el punto de entrada `/native` para dejar Overlay fuera de tu bundle.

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
| `modelValue` (`v-model`) | `T \| null` (`T[]` with `multiple`) | — | Valor controlado. |
| `defaultValue` | same | `null` (`[]`) | Valor inicial cuando no es controlado. |
| `@valueChange` | `(value) => void` | — | Se llama en cada cambio del usuario y al restablecer el formulario. |
| `multiple` | `boolean` | `false` | Selecciona un array en lugar de un solo valor. |
| `itemToKey` | `(value) => string` | `String` | Mapea un valor a `<option value>` y al valor enviado en el formulario. |
| `name`, `form`, `required`, `disabled`, `autocomplete` | native | — | Reenviados al `<select>`. |
| `invalid` | `boolean` | `false` | Marca el campo como inválido desde fuera, por ejemplo un error de una librería de formularios: establece `data-invalid` y `aria-invalid`. No se limpia con un cambio. |
| default slot | `VNode[]` | — | Las partes. Root no renderiza ningún elemento. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | ninguno | Gestiona el valor, las props de formulario y la colección de opciones. |
| `Label` | `label` | Vinculada al control. |
| `Control` | `select` | El único elemento enfocable. Las demás props se reenvían. |
| `Option` | `option` | `value`, `disabled`, `textValue`. |
| `OptionGroup` | `optgroup` | `label`, `disabled`; deshabilitarlo deshabilita sus opciones. |
| `Indicator` | `span` | Espacio decorativo, `aria-hidden`. |

### Placeholder

Renderiza una opción cuyo valor sea `null` para el estado vacío. Su clave es `""`, y el control recibe `data-placeholder` mientras está seleccionada.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-disabled` | Control, Label, Indicator, Option, OptionGroup | Estado deshabilitado. |
| `data-required` | Control, Label | El campo es obligatorio. |
| `data-invalid` | Control | Se establece tras el evento `invalid` del navegador, se limpia al cambiar. |
| `data-placeholder` | Control | El valor único está vacío. |

## Select

Un select personalizado con un popover flotante, construido sobre Overlay. Usa el patrón combobox select-only de WAI-ARIA: el foco permanece en el trigger y el elemento resaltado se anuncia mediante `aria-activedescendant`. Impórtalo desde el punto de entrada `/select`.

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
| `modelValue` (`v-model`) | `T \| null` | — | Valor seleccionado. Controlado cuando está definido. |
| `defaultValue` | `T \| null` | `null` | Valor inicial cuando no es controlado. |
| `@valueChange` | `(value) => void` | — | Se llama cuando cambia el valor. |
| `open` (`v-model:open`) | `boolean` | — | Estado de apertura controlado. |
| `defaultOpen` | `boolean` | `false` | Estado de apertura inicial. |
| `@openChange` | `(open, reason) => void` | — | Se llama con el nuevo estado y un motivo: `trigger`, `keyboard`, `select`, `escape`, `tab`, `outside`, `toggle`, `empty` o `imperative`. |
| `itemToKey` | `(value: T) => string` | `String` | Mapea un valor a una clave de texto estable. Por defecto `String`. |
| `itemToString` | `(value: T) => string` | `String` | Etiqueta para un valor seleccionado cuyo elemento no está montado. |
| `disabled`, `required` | `boolean` | `false` | Impide abrir y seleccionar. |
| `invalid` | `boolean` | `false` | Marca el campo como inválido desde fuera, por ejemplo un error de una librería de formularios: establece `data-invalid` y `aria-invalid`. No se limpia con un cambio. |
| `closeOnSelect` | `boolean` | `true` | Cerrar tras elegir. |
| `allowsEmptyCollection` | `boolean` | `true` | Cuando es `false`, el popover no se abre si no hay nada que mostrar. |
| `loop` | `boolean` | `false` | Envuelve la navegación por teclado en los extremos. |
| `placement` | `Placement` | `"bottom-start"` | Ubicación preferida del popover. |
| `offset` | `number` | `4` | Separación entre el ancla y el popover, en píxeles. |
| `matchWidth` | `boolean` | `true` | Establece `--omniselect-anchor-width` en el popover. |
| `portal` | `boolean \| Element` | `true` | `true` hace portal a `document.body`, un elemento hace portal allí, `false` renderiza en su lugar. |
| `children` | `VNode[]` | — | Las partes. Root no renderiza ningún elemento. |

### Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Root` | ninguno | Estado, ids y la colección de opciones. |
| `Label` | `span` | Nombre accesible, referenciado por el trigger. |
| `Control` | `div` | Agrupa trigger y clear; el popover se ancla a él. |
| `Trigger` | `button` | `role="combobox"`; alterna el popover y gestiona el teclado. |
| `Value` | `span` | Etiqueta seleccionada o placeholder. |
| `Clear` | `button` | Restablece la selección. Colócalo junto al trigger. |
| `Indicator` | `span` | Icono decorativo, `aria-hidden`. |
| `Popover` | `div` | Superficie flotante con flip y shift, cerrada con Escape y clic fuera. |
| `List` | `div` | `role="listbox"`. |
| `Group`, `GroupLabel` | `div` | `role="group"` etiquetado por su label; `disabled` se propaga en cascada. |
| `Item` | `div` | `role="option"`; acepta `value`, `disabled`, `textValue`. |
| `ItemIndicator` | `span` | Se renderiza solo mientras su elemento está seleccionado. |
| `Empty` | `div` | Se renderiza cuando no hay nada que mostrar. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover` `forceMount` | `boolean` | `false` | Mantiene el popover en el DOM (oculto) mientras está cerrado. |
| `Value` `placeholder` | `string` | — | Se muestra cuando no hay nada seleccionado. |
| `Clear` `label` | `string` | `"Clear selection"` | Nombre accesible del botón Clear. |
| `Item` `value`, `disabled`, `textValue` | `T`, `boolean`, `string` | — | Valor de la opción; el trigger muestra su texto. Texto usado para Value y escritura anticipada (type-ahead). |

### Keyboard

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown / ArrowUp | Abre en el elemento seleccionado, primero o último | Mueve el resaltado |
| Home / End | Abre en el primer / último elemento | Va al primer / último elemento |
| PageDown / PageUp | — | Avanza de diez en diez elementos |
| Enter / Space | Abre | Selecciona el elemento resaltado |
| Alt+ArrowUp | — | Selecciona el elemento resaltado y cierra |
| Tab | — | Selecciona el elemento resaltado, cierra y mueve el foco |
| Escape | — | Cierra y devuelve el foco al trigger |
| Caracteres imprimibles | Selecciona el elemento coincidente | Resalta el elemento coincidente |
| Backspace / Delete | Limpia, cuando hay un `Clear` montado | — |

### Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Trigger, Control, Indicator, Popover, List | `open` o `closed`. |
| `data-placeholder` | Trigger, Value | No hay nada seleccionado. |
| `data-highlighted` | Item | Resaltado por teclado o puntero. |
| `data-selected`, `data-state` | Item | Seleccionado (`checked`) o no. |
| `data-disabled` | Root parts, Item, Group | Estado deshabilitado. |
| `data-side`, `data-align` | Popover | Ubicación resuelta. |
| `--omniselect-anchor-width` | Popover | Ancho del control, para `matchWidth`. |
| `--omniselect-available-height` | Popover | Espacio disponible en el lado del popover. |

### Combobox

Añade `Select.Input` para convertir Select en un combobox buscable (combobox editable WAI-ARIA con autocompletado de lista). El input toma `role="combobox"` y mantiene el foco; el trigger pasa a ser un botón normal etiquetado por `triggerLabel`. Los elementos se filtran a medida que el usuario escribe.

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
| `inputValue`, `defaultInputValue` | `string` | `""` | Texto de búsqueda. Controlado cuando `inputValue` está definido. |
| `onInputChange` | `(text, reason) => void` | — | Motivo: `input`, `select`, `clear`, `close` o `reset`. |
| `filter` | `FilterFn \| false` | contains | Función personalizada `(item, query) => boolean`, o `false` para filtrar fuera (búsqueda asíncrona). |
| `openOnFocus`, `openOnInput` | `boolean` | `false`, `true` | Abrir cuando el input recibe foco o al escribir. |
| `selectionBehavior` | `"replace-input" \| "keep-input" \| "clear-input"` | `"replace-input"` | Qué muestra el input tras elegir. |
| `restoreOnBlur` | `boolean` | `true` | Restaurar la etiqueta seleccionada cuando el input pierde el foco. |
| `autoHighlight`, `autoSelectOnTab` | `boolean` | `true`, `false` | Resaltar la primera coincidencia al escribir; seleccionar el resaltado con Tab. |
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

El filtrado no distingue diacríticos ni mayúsculas. Los elementos filtrados siguen registrados pero no renderizan nada, y un grupo sin coincidencias se oculta. Durante la composición IME, las teclas y el filtrado esperan a que termine la composición. El servidor renderiza el marcado select-only y el primer efecto en cliente cambia a la semántica de combobox.

### Popover search

Coloca `Select.Input` dentro de `Select.Popover`, encima de la lista, para tener una caja de búsqueda incrustada en el desplegable. El trigger sigue siendo un control select normal (placeholder, valor o chips). Abrir el popover enfoca el input, las flechas y Enter funcionan al escribir, la caja empieza vacía y se limpia en cada cierre, y las selecciones nunca la desplazan. El input tiene `role="combobox"` mientras el trigger conserva su etiqueta y valor, Backspace en la caja no elimina chips, y el foco vuelve al trigger al cerrar. En el combobox en línea, pulsar en cualquier parte del control (que no sea un botón ni el input) enfoca el input y abre la lista. Estiliza el control como un único contenedor redondeado, usa `--omniselect-anchor-width` para el ancho del popover y pon la caja de búsqueda con `position: sticky`; los ejemplos muestran todo esto.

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

Establece `multiple` para seleccionar un array de valores. La lista permanece abierta tras elegir, `Value` une las etiquetas y `Value` también expone los elementos seleccionados para que puedas renderizar chips. El patrón es el listbox multiseleccionable de APG: `aria-multiselectable` en la lista y `aria-selected` en cada elemento.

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
| `multiple` | `boolean` | `false` | Seleccionar un array de valores; `closeOnSelect` es `false` por defecto. |
| `maxSelected` | `number` | — | Deshabilita los elementos restantes una vez seleccionados tantos. |
| `announce`, `messages` | `boolean`, `{ added, removed }` | `true` | Anuncios corteses en región viva al añadir o quitar; sobrescribe el texto para i18n. |

### Multiple keyboard

| Key | Closed | Open |
| --- | --- | --- |
| Enter / Space | Abre | Alterna el elemento resaltado y mantiene abierta la lista |
| Shift+ArrowDown / Shift+ArrowUp | — | Se mueve y añade el elemento a la selección |
| Ctrl+A / Cmd+A | — | Selecciona todos los elementos visibles (sin `maxSelected`) |
| Backspace | Elimina el último valor cuando el input está vacío (combobox) | Elimina el último valor cuando el input está vacío (combobox) |

### Forms

Establecer `name` (o `required`) añade un `<select>` nativo oculto visualmente dentro de Root, de modo que el valor participa en el envío de `<form>`, `FormData`, validación de restricciones y restablecimiento del formulario igual que un `NativeSelect`. Los valores múltiples se envían como entradas repetidas.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name`, `form` | `string` | — | Nombre del campo e id del `<form>` propietario. |
| `required` | `boolean` | `false` | Bloquea el envío del formulario mientras no hay nada seleccionado; el trigger recibe `data-invalid` y foco. |
| `value` in FormData | keys | — | Cada valor se envía como su cadena `itemToKey`. |

Con `Select.Input`, al elegir se limpia el input y la lista permanece abierta por defecto (`selectionBehavior="clear-input"`). Restablecer el formulario restaura `defaultValue` (controlado: llama a `onValueChange` con él). El autocompletado mediante el campo oculto mapea las claves de vuelta a valores e ignora claves desconocidas.

### Async loading

`Select.LoadMore` es un centinela para datos paginados. Ponlo al final dentro de `Select.List`; llama a `onLoadMore` cuando entra en la vista al desplazarse (o cuando el teclado llega al último elemento) mientras la lista está abierta, `hasMore` es `true` e `isLoading` es `false`. La librería nunca hace peticiones: tú controlas la petición, el estado de página y el debounce.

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
| `isLoading` | `boolean` | **required** | Se está obteniendo una página. |
| `hasMore` | `boolean` | **required** | Existen más páginas. |
| `onLoadMore` | `() => void` | **required** | Obtener la siguiente página. |
| `rootMargin` | `string` | `"0px 0px 64px 0px"` | Distancia de precarga alrededor del contenedor con scroll. |
| `...div props` | — | — | Reenviados al centinela, que tiene `aria-hidden`. |

### Async hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-loading` | LoadMore | Se está cargando una página. |
| `data-has-more` | LoadMore | Existen más páginas. |
| `aria-busy` | List | Se está cargando una página. |

Las peticiones duplicadas se bloquean mientras `isLoading` es `true`. Cuando termina una página y el centinela sigue visible (una página corta), la siguiente página se carga sin otro desplazamiento. Los elementos se añaden sin mover el resaltado, la posición de scroll ni el foco. La lista recibe `aria-busy` mientras carga, `Empty` espera hasta que termine la carga y una región viva anuncia el progreso (sobrescribe con `messages.loading` y `messages.loaded`). Para búsqueda asíncrona, combina `filter={false}` con `onInputChange` y `LoadMore`; los valores seleccionados conservan sus etiquetas mediante `itemToString`.

### Notes

- Los elementos se registran mientras el popover está montado. Hasta que se abre, un valor seleccionado no tiene etiqueta: pasa `itemToString` o establece `forceMount` en `Popover` para mantener los elementos registrados (esto también permite que el type-ahead funcione cerrado).
- `Popover` permanece montado con `data-state="closed"` hasta que termina su animación CSS de salida, así que anima con CSS puro.
- Escape y los clics fuera pasan por la pila de capas compartida de Overlay. Un Select dentro de un `Dialog` de Overlay se cierra primero con Escape. Dentro de un Dialog modal, establece `portal={false}` (o haz portal dentro del contenido del diálogo), porque un modal marca inertes a los demás hijos del body.
- `Clear` e `Indicator` no deben colocarse dentro de `Trigger`, y `Item`, `Group` y `Empty` deben colocarse dentro de `List`; las compilaciones de desarrollo avisan en caso contrario.

## Status

Están disponibles `NativeSelect`, `Select` (simple, múltiple, formularios), búsqueda en combobox y carga asíncrona (`Select.LoadMore`). El paquete también exporta los tipos de Overlay indicados abajo.

| Export | From |
| --- | --- |
| `DismissReason` (type) | `@zealakit/overlay-vue` |
| `Placement` (type) | `@zealakit/ui-engine/position` |

## Agent Skill

- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — reglas de instalación e importación para Vue.

## License

MIT © Zealakit
