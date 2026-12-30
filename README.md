# Chakra UI Lab · with-chakra-ui

Ejemplo modernizado de [`with-chakra-ui`](https://github.com/igormclven/with-chakra-ui) para **Next.js 16 App Router**, **React 19**, **TypeScript** y **Chakra UI v3**. Mantiene el espíritu del ejemplo original —Chakra UI, Next.js, modo claro/oscuro y una landing sencilla— y lo amplía con una galería de componentes, un laboratorio de tema/tokens, streaming con Suspense, una tabla de datos, un formulario avanzado, un panel de gráficas, animaciones y pruebas en los tres motores de navegador de Playwright.

## Stack

- Node.js `26.15.1` y npm `12.2.3`
- Next.js `16.5.3` con App Router y Turbopack
- React y React DOM `19.3.1`
- TypeScript `7.1.2` en modo estricto
- Chakra UI `3.38.0` y Emotion `11.14.0`
- `next-themes` `0.4.6` para el modo claro/oscuro/sistema
- `react-icons` `5.7.0` (iconos de Lucide)
- `@tanstack/react-table` `9.3.8` (modelo headless de tabla)
- `react-hook-form` `7.94.0`, `zod` `4.6.7` y `@hookform/resolvers` `7.1.0` (formularios)
- `recharts` `3.11.3` (gráficas)
- `motion` `15.0.3` (animaciones)
- Vitest, Testing Library, Oxlint, Oxfmt, Playwright y `@chakra-ui/cli` (`typegen`)

## Rutas

| Ruta           | Contenido                                                                                                                                                            |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`            | Hero, tarjetas de acceso, recursos del ecosistema y una sección renderizada en streaming con `<Suspense>` y `connection()`.                                          |
| `/componentes` | Galería interactiva: botones, formularios, campos, checkbox, radio, switch, slider, alertas, tarjetas, tabla, tabs, acordeón, menú, tooltip, dialog, drawer y toast. |
| `/playground`  | Laboratorio de tema: modo de color, paleta de acento, radio, densidad y movimiento; persistencia en `localStorage` y snippet copiable.                               |
| `/tabla`       | Tabla de datos con TanStack Table v9: orden por columna con `aria-sort`, búsqueda global, paginación, selección de filas y estado vacío.                             |
| `/formulario`  | Formulario avanzado con react-hook-form + zod v4: validación por campo, envío asíncrono, errores de servidor mapeados y reinicio tras éxito.                         |
| `/panel`       | Panel de métricas con Recharts 3: área, barras y donut con tokens del tema y tablas equivalentes accesibles.                                                         |
| `/animaciones` | Showcase de Motion: reveal, escalonado, hover/press y presencia, desactivables con `prefers-reduced-motion` o el interruptor del laboratorio.                        |

Estados incluidos: `loading.tsx`, `error.tsx`, `not-found.tsx` y una página 404 personalizada.

## Funcionalidades

- **Chakra UI v3 real:** sistema propio con `createSystem` y `defineConfig`, tokens de marca con variantes claro/oscuro, tokens semánticos, fuentes del sistema y breakpoints personalizados.
- **Modo de color:** claro, oscuro y sistema con `next-themes`; sin parpadeos ni errores de hidratación.
- **Laboratorio persistente:** preferencias validadas y guardadas en `localStorage` (`with-chakra-ui:lab-settings`), restauradas después del montaje y con botón de restablecimiento.
- **Galería de componentes:** componentes compuestos de Chakra v3 (`Field`, `Dialog`, `Drawer`, `Tabs`, `Accordion`, `Menu`, `Table`, `Clipboard`, `Toast`, etc.).
- **Streaming SSR:** `EmotionRegistry` con `@emotion/cache` y `useServerInsertedHTML` inyecta los estilos de Emotion en el HTML, incluso cuando Chakra renderiza dentro de un chunk de `<Suspense>`.
- **Accesibilidad:** enlaces de salto, roles ARIA, foco gestionado por Ark UI, etiquetas en español, respeto a `prefers-reduced-motion` y opción explícita para desactivar animaciones.
- **Tabla de datos:** TanStack Table v9 headless sobre la `Table` de Chakra, con estado vacío y contador de resultados.
- **Formulario avanzado:** esquema zod v4 compartido, errores de campo y de servidor, y estados de carga/éxito.
- **Gráficas:** Recharts 3 en componentes cliente, colores leídos con `useToken` para seguir claro/oscuro y la paleta del playground.
- **Animaciones:** Motion con `useReducedMotion` y el ajuste `motion` del laboratorio; sin animación el contenido se renderiza inerte y visible.
- **Responsive:** diseño adaptable sin scroll horizontal desde 375 px.

## Empezar

```bash
nvm use
npm ci
npm run dev
```

Abre <http://localhost:3000>.

Para servir el build de producción:

```bash
npm run build
npm run start
```

## Scripts

| Script                 | Descripción                                                             |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo con Turbopack.                                   |
| `npm run build`        | Genera tipos de Chakra y compila el build de producción.                |
| `npm run start`        | Sirve el build de producción.                                           |
| `npm run typegen`      | Ejecuta `chakra typegen` sobre el tema.                                 |
| `npm run typecheck`    | Genera tipos de rutas y de Chakra y ejecuta `tsc --noEmit`.             |
| `npm run lint`         | Oxlint con reglas de TypeScript, React, Next.js y accesibilidad.        |
| `npm run format`       | Aplica Oxfmt.                                                           |
| `npm run format:check` | Comprueba el formato sin escribir.                                      |
| `npm run test`         | Pruebas unitarias y de componentes con Vitest.                          |
| `npm run test:watch`   | Vitest en modo observador.                                              |
| `npm run test:e2e`     | Playwright contra un build de producción en Chromium, Firefox y WebKit. |
| `npm run audit`        | Auditoría de dependencias con nivel moderado.                           |
| `npm run check`        | Formato, lint, tipos, pruebas y build.                                  |

## Arquitectura

```text
src/
  app/                 Rutas App Router, layout, estados y estilos globales
  components/
    lab/               Provider de preferencias del laboratorio
    layout/            Header, footer y cabecera de páginas
    home/              Hero, tarjetas y panel en streaming
    playground/        Controles, vista previa y panel de código
    showcase/          Galería de componentes, overlays, tabla, formulario y animaciones
    charts/            Gráficas del panel
    motion/            Componente Reveal basado en Motion
    ui/                Provider de Chakra, color mode, EmotionRegistry y snippets
  lib/
    theme.ts           Sistema Chakra UI v3 (createSystem + defineConfig)
    lab-settings.ts    Tipos, validación, merging y snippet del laboratorio
    table-data.ts      Dataset, resumen y formato de la tabla
    form-schema.ts     Esquema zod y submitter del formulario
    chart-data.ts      Series, totales y formato del panel
```

### Chakra UI v3 + Next.js App Router

- `Provider` es un Client Component que compone `ChakraProvider value={system}` con `ThemeProvider` de `next-themes`.
- El `<html>` lleva `suppressHydrationWarning` para que `next-themes` aplique la clase `dark`/`light` desde su script inline.
- `EmotionRegistry` envuelve la aplicación en `layout.tsx` y usa `useServerInsertedHTML` para volcar los estilos generados por Emotion en cada flush del streaming.
- La sección en streaming de la portada usa `connection()` y un `<Suspense>` con `Skeleton` como fallback; el resultado final confirma que los estilos de Chakra llegan también en ese chunk.
- Se probó con **Turbopack** (el valor por defecto de Next 16.5.3) sin errores de compilación, hidratación ni estilos.

### Migración desde Chakra UI 1.x

Cambios principales respecto al ejemplo original:

| Antes (v1)                                                | Ahora (v3)                                               |
| --------------------------------------------------------- | -------------------------------------------------------- |
| `extendTheme` + `createBreakpoints`                       | `createSystem(defaultConfig, defineConfig(...))`         |
| `ChakraProvider theme={theme}` + `resetCSS`               | `ChakraProvider value={system}`                          |
| `ColorModeProvider`, `useColorMode`, `useColorModeScript` | `next-themes` (`ThemeProvider`, `useTheme`)              |
| `@chakra-ui/icons`                                        | `react-icons/lu`                                         |
| `@chakra-ui/next-js`                                      | `asChild` en los componentes de Chakra                   |
| `framer-motion` y `@emotion/styled`                       | Eliminados; solo `@emotion/react` y `@emotion/cache`     |
| `List`, `ListIcon`, `ListItem`                            | `List.Root`, `List.Indicator`, `List.Item`               |
| `Link isExternal`                                         | `target="_blank"` + `rel="noopener noreferrer"`          |
| `bgGradient="linear(...)"`                                | `bgGradient="to-r"` + `gradientFrom` / `gradientTo`      |
| `Switch isChecked / onChange`                             | `Switch` compuesto con `checked` / `onCheckedChange`     |
| Pages Router (`_app.js`, `_document.js`)                  | App Router (`layout.tsx`, `page.tsx`, providers cliente) |

El antiguo `icons.logo` del tema se sustituyó por un icono SVG de aplicación y componentes de icono de `react-icons`.

## Pruebas

```bash
npm run check
npm run test:e2e
```

- **Vitest + Testing Library:** 60 pruebas que cubren el tema, validación/merge de preferencias, persistencia y errores de almacenamiento, controles y copia del playground, formularios, tabs, acordeón, dialog, drawer, menú, toast, estados de error, tabla de datos, formulario avanzado, gráficas y animaciones.
- **Playwright:** casos por navegador sobre el build de producción en Chromium, Firefox y WebKit. Comprueban errores de consola, navegación (incluidas las rutas nuevas), streaming, persistencia de tema y preferencias, interacciones de la galería, copia al portapapeles, overflow horizontal a 375 px, HTML SSR con estilos de Emotion y la página 404.

Para instalar los navegadores la primera vez:

```bash
npx playwright install chromium firefox webkit
```

En distribuciones Linux sin las dependencias del sistema para WebKit puede ser necesario ejecutar `npx playwright install-deps`.

## Despliegue en Vercel

El proyecto no requiere variables de entorno ni backend. Vercel puede construir y desplegar el repositorio directamente con la configuración detectada de Next.js (`npm run build` ejecuta el `typegen` de Chakra antes del build).

## Créditos

- [Chakra UI](https://chakra-ui.com) y su guía de migración a v3.
- [Next.js](https://nextjs.org) y su ejemplo original `with-chakra-ui`.
- [Emotion](https://emotion.sh) y [next-themes](https://github.com/pacocoursey/next-themes).
- Iconos de [Lucide](https://lucide.dev) vía `react-icons`.
