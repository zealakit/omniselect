# Zealakit Omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Primitivas headless de Select y Combobox para construir interfaces de selección en Vanilla TypeScript, React, Vue y Svelte.

- **Core** — `@zealakit/omniselect`, el paquete compartido de lógica headless para selección, colecciones, navegación por teclado y filtrado. Úsalo directamente o junto con un adaptador.
- **Adapters** — paquetes para React, Vue, Svelte y Vanilla. Cada uno hace flotar la lista sobre `@zealakit/ui-engine` (capas y `/position`) para el posicionamiento y cierre.
- **Seguro para SSR** — importar un paquete nunca accede a variables globales del navegador.

Omniselect solo gestiona el estado de selección, la navegación por teclado, los atributos de accesibilidad y la conexión del popover sobre el engine. No incluye estilos, temas ni iconos.

> **Note**
> Omniselect es un conjunto enfocado de primitivas headless para Select y Combobox, construido sobre `@zealakit/ui-engine`. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total de lo visual. La virtualización, las opciones creables y los componentes de etiquetas integrados no están implementados.
>
> Omniselect no reemplaza a una biblioteca UI completa ni a un sistema de diseño. Úsalo cuando necesites primitivas de selección accesibles sin adoptar un kit grande, o cuando el select de tu biblioteca actual sea difícil de reestilizar.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/omniselect` | Core headless (independiente del framework) | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md) |
| `@zealakit/omniselect-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vanilla/overview.es-ES.md) |
| `@zealakit/omniselect-react` | React 18 / 19 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/react/overview.es-ES.md) |
| `@zealakit/omniselect-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/vue/overview.es-ES.md) |
| `@zealakit/omniselect-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/omniselect/blob/main/docs/packages/svelte/overview.es-ES.md) |

Instala `@zealakit/omniselect`, el adaptador de tu framework y `@zealakit/ui-engine` (que tanto core como cada adaptador declaran como **peer** para que todos los paquetes Zealakit en la página compartan una pila de capas y una región viva). O instala solo `@zealakit/omniselect` y `@zealakit/ui-engine` para uso headless.

## Installation

```bash
# With a framework adapter (3-piece install)
pnpm add @zealakit/omniselect @zealakit/omniselect-vanilla @zealakit/ui-engine
pnpm add @zealakit/omniselect @zealakit/omniselect-react @zealakit/ui-engine
pnpm add @zealakit/omniselect @zealakit/omniselect-vue @zealakit/ui-engine
pnpm add @zealakit/omniselect @zealakit/omniselect-svelte @zealakit/ui-engine

# Headless core only
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

## Examples

La carpeta [`examples/`](https://github.com/zealakit/omniselect/blob/main/examples) contiene proyectos de integración ejecutables para Vanilla, React, Vue, Svelte y Next.js. Importan los paquetes compilados del workspace, así que compila primero. Cada ejemplo muestra un `NativeSelect` y un `Select`, además de un formulario validado (react-hook-form + zod, vee-validate + zod, TanStack Form + zod o `FormData` + zod simple).

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Specs

- [Guía de migración (1.0.0)](https://github.com/zealakit/omniselect/blob/main/docs/specs/migration/migration.es-ES.md) — actualización de `@zealakit/overlay-*` a `@zealakit/ui-engine`.

## Agent Skills

Añade la skill de integración de tu framework al directorio de skills de tu agente:

- [Omniselect React](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-react.md) — reglas de instalación e importación para React.
- [Omniselect Vue](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vue.md) — reglas de instalación e importación para Vue.
- [Omniselect Svelte](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-svelte.md) — reglas de instalación e importación para Svelte.
- [Omniselect Vanilla](https://github.com/zealakit/omniselect/blob/main/skills/omniselect-vanilla.md) — reglas de instalación e importación para Vanilla.

## License

MIT © Zealakit
