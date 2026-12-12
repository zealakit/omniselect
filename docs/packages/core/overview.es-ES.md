# @zealakit/omniselect

[English](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/omniselect/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Omniselect cover](https://github.com/zealakit/omniselect/blob/main/assets/images/omniselect-cover.jpg?raw=true)

Lógica independiente del framework para selección, colecciones, navegación por teclado y filtrado para Zealakit Omniselect. Úsala directamente para integraciones headless o combínala con alguno de los adaptadores de framework (`@zealakit/omniselect-react`, `@zealakit/omniselect-vue`, `@zealakit/omniselect-svelte`, `@zealakit/omniselect-vanilla`).

Core no renderiza nada ni incluye CSS. Tiene cero dependencias en tiempo de ejecución, declara `@zealakit/ui-engine` como peer dependency y nunca importa un framework.

> **Note**
> Omniselect es un conjunto enfocado de primitivas headless para Select y Combobox, construido sobre `@zealakit/ui-engine`. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total de lo visual. La virtualización, las opciones creables y los componentes de etiquetas integrados no están implementados.
>
> Omniselect no reemplaza a una biblioteca UI completa ni a un sistema de diseño. Úsalo cuando necesites primitivas de selección accesibles sin adoptar un kit grande, o cuando el select de tu biblioteca actual sea difícil de reestilizar.

## Install

```bash
pnpm add @zealakit/omniselect @zealakit/ui-engine
```

Cero dependencias en tiempo de ejecución; `@zealakit/ui-engine` es una peer dependency para que todos los paquetes Zealakit en la página compartan una pila de capas y una región viva.

## Public API

| Export | Purpose |
| --- | --- |
| `getGlobalState(name, create)` | Estado global de página compartido por cada copia empaquetada de core, almacenado en `globalThis` bajo una clave `Symbol.for` versionada. |

Por ahora solo se exporta el helper de estado compartido. Los módulos de selección, colección y navegación llegarán con los lanzamientos de los componentes.

## License

MIT © Zealakit
