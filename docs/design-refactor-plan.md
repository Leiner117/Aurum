# Aurum — Plan de refactor de diseño (suavidad, animaciones, rendimiento y componentes)

> Estado: **Aplicado** (2026-11-30) — ver [§10 Resultados](#10-resultados-de-la-implementación) · Alcance: capa de presentación (web + shell Android/Capacitor).
> Regla de oro: **cambia cómo se ve y cómo se siente, no lo que hace.**

## 1. Objetivo

Que Aurum se sienta **más fluida, más pulida y más rápida**, como una app nativa premium, **sin tocar**:

- la lógica de negocio (ViewModels, thunks, slices de Redux, Supabase, RLS, migraciones, rutas de API);
- los flujos, los textos ni el orden de los campos de los formularios;
- la identidad visual: **dorado/ámbar como color de marca, neutros cálidos, modo oscuro casi negro, estética sobria y minimalista**;
- la arquitectura MVVM y las convenciones de `CLAUDE.md` (componentes como UI pura, constantes en `constants/`, ~150 líneas por archivo, nombres de archivo).

"El alma de Aurum" que se conserva: **oro sobre negro**, calma visual, números como protagonistas y la sensación de app nativa en Android (háptica, botón atrás, biometría, FAB arrastrable).

---

## 2. Diagnóstico del código actual

### 2.1 Animaciones y suavidad

| Hallazgo | Dónde | Efecto |
|---|---|---|
| Los toasts usan `animate-in slide-in-from-right-full`, clases de `tailwindcss-animate`, **que no está instalado** | `components/ui/Toast.tsx` | Los toasts aparecen y desaparecen de golpe, sin animación |
| `Modal` hace `if (!isOpen) return null`: no hay animación de entrada ni de salida | `components/ui/Modal.tsx` | Los diálogos "saltan"; al cerrar, desaparecen en seco |
| El drawer móvil se monta y desmonta sin transición | `components/layout/MobileNav.tsx` | El menú lateral no se desliza |
| El menú del FAB tiene animación de entrada (`floatMenuIn`) pero no de salida | `components/layout/FloatingMenu.tsx` | Asimetría: abre suave y cierra de golpe |
| El botón del FAB tiene `transition-all duration-200` también **mientras se arrastra** | `FloatingMenu.tsx` | Durante el arrastre la transición "persigue" al dedo y da sensación de lag |
| Las barras de progreso animan `width` con `transition-all` | `BudgetProgress.tsx`, `GoalCard.tsx` | Fuerza layout en cada frame; en un WebView de gama media se nota |
| No hay transiciones entre páginas | `app/(dashboard)/*` | Cada navegación es un corte seco |
| El cambio de tema es instantáneo | `providers/ThemeProvider.tsx` | Parpadeo brusco claro ↔ oscuro |
| No se respeta `prefers-reduced-motion` | global | Problema de accesibilidad cuando se añadan más animaciones |

### 2.2 Rendimiento real y percibido

| Hallazgo | Dónde | Efecto |
|---|---|---|
| Cada página muestra un **spinner a pantalla completa** mientras `isLoading`, **aunque ya haya datos en caché** (Redux Persist guarda accounts, categories, budgets, etc.) | `accounts/page.tsx`, `budgets/page.tsx`, `expenses/page.tsx`… | Cada visita a una página hace parpadear lo ya conocido → spinner → los mismos datos |
| Todos los `loading.tsx` usan `PageSpinner` | `app/(dashboard)/**/loading.tsx` | Sin esqueleto con la forma de la página; salto de layout al llegar el contenido |
| `PersistGate` bloquea **toda** la app con un spinner hasta rehidratar | `providers/ReduxProvider.tsx` | Primer pintado = spinner genérico, no la marca |
| El tema se aplica en un `useEffect` | `ThemeProvider.tsx` | **Flash de tema claro** al abrir la app en modo oscuro |
| Fuga de listener: `removeEventListener` recibe una función distinta de la que se registró | `ThemeProvider.tsx` | Se acumulan listeners de `prefers-color-scheme` cada vez que cambia el tema |
| El arrastre del FAB hace `setState` en cada `pointermove` y posiciona con `bottom/right` | `useFloatingMenuViewModel.ts` | Re-render de React + layout en cada frame del arrastre |
| Recharts (pesado) se importa de forma estática en el Dashboard, que es la primera pantalla | `app/(dashboard)/page.tsx` | Más JS en la ruta crítica |
| Transacciones renderiza **a la vez** la lista móvil y la tabla de escritorio (ocultas por CSS), y cada fila monta su propio `ExpenseRowActions` con 2 `Modal` + 1 `ExpenseForm` | `expenses/page.tsx`, `ExpenseRowActions.tsx` | 2× DOM por fila y 4 modales por fila; `columns` se recrea en cada render |
| Selectores que devuelven el slice completo (`useAppSelector((s) => s.expenses)`) | varios ViewModels | Re-render de la página ante cualquier cambio del slice |
| `backdrop-blur-sm` en el fondo del modal | `Modal.tsx` | El blur es caro en WebView Android de gama media |
| El valor de `ThemeContext` no está memoizado | `ThemeProvider.tsx` | Re-render de todos los consumidores en cada render del provider |

### 2.3 Diseño de componentes y consistencia

| Hallazgo | Dónde | Efecto |
|---|---|---|
| Botón primario con `text-white` sobre `#f59e0b` (contraste ≈ 2.1:1, **no cumple WCAG**), mientras la navegación usa `--color-primary-foreground` (negro) | `Button.tsx` vs `Sidebar.tsx` | Inconsistencia visual y de accesibilidad |
| Colores de Tailwind hardcodeados (`green-100`, `red-50`, `yellow-950`, `blue-500`…) en lugar de tokens | `Badge.tsx`, `Toast.tsx`, `BudgetProgress.tsx` y ~30 usos más | Los estados no siguen la paleta; difícil de afinar el modo oscuro |
| `NAV_ITEMS` duplicado en `Sidebar` y `MobileNav` | `components/layout/` | Dos fuentes de verdad |
| Botones de icono de 32 px (`h-8 w-8`) | `ExpenseRowActions`, `Header`, `DataTable` | Por debajo del mínimo táctil (44–48 px) en móvil |
| El toast (abajo a la derecha) **se superpone al FAB** (también abajo a la derecha) | `ToastProvider.tsx` + `FloatingMenu.tsx` | El toast tapa el botón principal |
| El bloqueo de scroll del modal se aplica a `body`, pero quien hace scroll es `<main>` | `Modal.tsx` + `(dashboard)/layout.tsx` | El contenido de fondo puede seguir haciendo scroll |
| Sin `-webkit-tap-highlight-color`, sin `overscroll-behavior` | `globals.css` | Destello gris/azul al tocar en Android; rebote raro del scroll |
| Tipografía `system-ui` sin cifras tabulares globales | `globals.css` | Los importes "bailan" al cambiar; jerarquía numérica débil |
| Radios, sombras y elevaciones ad hoc (`rounded-lg/xl/2xl`, `shadow-sm/md/lg/xl` mezclados) | todo `components/` | Falta de sistema |
| Sin trampa de foco en modales/drawer | `Modal.tsx`, `MobileNav.tsx` | Accesibilidad de teclado |
| Tooltips de Recharts con estilos inline duplicados | `components/reports/*Chart.tsx` | Gráficos inconsistentes entre sí |

---

## 3. Dirección de diseño (evolución, no revolución)

### 3.1 Principios

1. **Oro sobre negro, con más profundidad.** Se mantiene `#f59e0b` como primario; se añade una escala dorada (50–950) para fondos suaves, bordes de foco y acentos, sin introducir colores nuevos de marca.
2. **Los números mandan.** Importes con cifras tabulares, mayor peso y jerarquía clara (importe → etiqueta → metadato).
3. **Movimiento con propósito.** Toda animación explica algo: de dónde viene un panel, qué cambió, qué se pulsó. Nada decorativo en bucle.
4. **Solo `transform` y `opacity`.** Ninguna animación toca `width`, `height`, `top`, `left`, `bottom` o `right`.
5. **Rápido > bonito.** Si una animación cuesta frames en un Android de gama media, se simplifica.
6. **Sensación nativa.** Hojas inferiores (bottom sheets) en móvil, estados de pulsación, háptica coherente, nada de destellos de tap.

### 3.2 Sistema de tokens (en `app/globals.css`, Tailwind v4 `@theme`)

```css
@theme inline {
  /* Marca: escala dorada derivada del primario actual */
  --color-gold-50:  #fffbeb;  --color-gold-100: #fef3c7;  --color-gold-200: #fde68a;
  --color-gold-300: #fcd34d;  --color-gold-400: #fbbf24;  --color-gold-500: #f59e0b;
  --color-gold-600: #d97706;  --color-gold-700: #b45309;  --color-gold-900: #78350f;
  --color-primary: var(--color-gold-500);
  --color-primary-hover: var(--color-gold-600);
  --color-primary-foreground: #0a0a0a;
  --color-primary-soft: var(--primary-soft);      /* fondo de chips/acento */

  /* Estados con variante suave (sustituyen green-100, red-50, etc.) */
  --color-success-soft: var(--success-soft);
  --color-danger-soft:  var(--danger-soft);
  --color-warning-soft: var(--warning-soft);
  --color-info-soft:    var(--info-soft);

  /* Radios */
  --radius-control: 0.625rem;  /* inputs, botones */
  --radius-card:    1rem;      /* tarjetas */
  --radius-sheet:   1.5rem;    /* hojas/modales */

  /* Elevación (definida por tema en :root / .dark) */
  --shadow-e1: var(--elev-1);
  --shadow-e2: var(--elev-2);
  --shadow-e3: var(--elev-3);

  /* Movimiento */
  --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-soft:  cubic-bezier(0.4, 0, 1, 1);
  --ease-spring:   cubic-bezier(0.34, 1.56, 0.64, 1);
  --animate-fade-in:  fade-in 200ms var(--ease-out-soft) both;
  --animate-scale-in: scale-in 220ms var(--ease-out-soft) both;
  --animate-sheet-in: sheet-in 320ms var(--ease-out-soft) both;
  --animate-page-in:  page-in 260ms var(--ease-out-soft) both;
  --animate-shimmer:  shimmer 1.4s linear infinite;
  /* + @keyframes fade-in/out, scale-in/out, sheet-in/out, page-in, shimmer, toast-in/out */
}
```

Duraciones de referencia (en `constants/motion.constants.ts` para el JS que las necesite):

| Token | ms | Uso |
|---|---|---|
| `MOTION_FAST` | 120 | Hover, pulsación, cambio de color |
| `MOTION_BASE` | 200 | Fade, popovers, toasts |
| `MOTION_SLOW` | 320 | Hojas, drawer, transición de página |
| `MOTION_EXIT_RATIO` | 0.75 | Las salidas son ~25 % más rápidas que las entradas |

### 3.3 Tipografía

- `next/font` con **Inter** (o **Geist**, que encaja con Next) cargada localmente → sin dependencia de red en el WebView y sin salto de fuente.
- `font-feature-settings: "tnum", "cv11"` en importes vía utilidad `.num` (o `tabular-nums` aplicado en `formatCurrency`, en los consumidores).
- Escala: `display` (importe principal del dashboard), `title`, `body`, `caption`. Mismos tamaños base que hoy, con más contraste de peso en los números.

### 3.4 Estilos base globales

```css
html { color-scheme: light; -webkit-tap-highlight-color: transparent; }
html.dark { color-scheme: dark; }
body { overscroll-behavior-y: none; text-rendering: optimizeLegibility; }
:focus-visible { outline: 2px solid var(--color-gold-400); outline-offset: 2px; }
::selection { background: var(--color-primary-soft); }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}
```

---

## 4. Arquitectura del refactor (respetando MVVM)

Toda la lógica nueva es **lógica de UI** (presencia, medidas, movimiento) y no toca datos. Siguiendo el precedente de `lib/native/use-is-native.ts`:

```
constants/
  motion.constants.ts        # duraciones, easings para JS, distancias de swipe
  navigation.constants.ts    # NAV_ITEMS único (Sidebar + MobileNav + FAB)
lib/ui/
  use-presence.ts            # monta/desmonta con fase "exiting" para animar salidas
  use-reduced-motion.ts      # matchMedia(prefers-reduced-motion)
  use-media-query.ts         # para decidir sheet vs dialog, lista vs tabla
  use-focus-trap.ts          # foco atrapado en Modal/Drawer
  use-scroll-lock.ts         # bloquea el scroll de <main>, no de body
components/ui/
  (existentes, mismas props)  Button, Card, Input, Select, Badge, Switch, Skeleton,
                              Spinner, EmptyState, DataTable, Toast, Modal
  (nuevos)                    IconButton, SegmentedControl, ProgressBar,
                              AnimatedNumber, Pressable, Sheet, ListItem
```

### 4.1 Contrato de no-regresión

- **Las props públicas de los componentes `ui/` no cambian** (solo se añaden props opcionales). Ningún consumidor necesita tocarse para recibir la mejora.
- **Las interfaces `XxxViewModelReturn` solo pueden crecer** (p. ej. `isRefreshing`), nunca cambiar ni perder campos. Los thunks, slices y queries no se tocan.
- Los textos visibles, el orden de los campos y las rutas se mantienen idénticos.

### 4.2 Sin librería de animación

Se descarta `framer-motion`/`motion`: añade 30–50 KB a un WebView y lo que necesitamos (entradas/salidas, hojas, listas) se cubre con **CSS keyframes + `usePresence` + Web Animations API** puntual. Esqueleto del hook:

```ts
// lib/ui/use-presence.ts
export const usePresence = (isOpen: boolean, exitMs: number) => {
  const [state, setState] = useState<"closed" | "open" | "exiting">(isOpen ? "open" : "closed");
  useEffect(() => {
    if (isOpen) return setState("open");
    if (state === "closed") return;
    setState("exiting");
    const t = setTimeout(() => setState("closed"), exitMs);
    return () => clearTimeout(t);
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps
  return { isMounted: state !== "closed", isExiting: state === "exiting" };
};
```

---

## 5. Plan por fases

Cada fase = una rama `feat/design-<fase>` → PR → merge, con commits convencionales (`refactor(ui): …`, `perf: …`, `feat(ui): …`). Cada fase deja la app funcionando y se puede publicar por separado.

### Fase 0 — Línea base y red de seguridad (antes de tocar nada)

1. **Capturas de referencia** con Playwright de todas las rutas (`/`, `/accounts`, `/expenses`, `/budgets`, `/reports`, `/goals`, `/recurring`, `/transfers`, `/categories`, `/settings`, `/login`) en **claro/oscuro × móvil (412 px)/escritorio (1280 px)**, con y sin datos. Se guardan fuera del repo y sirven para comparar cada PR.
2. **Métricas**: Lighthouse móvil del Dashboard y Transacciones (LCP, CLS, INP/TBT), tamaño de JS por ruta desde la salida de `next build --webpack`.
3. **Prueba en dispositivo**: grabar 10 s del arrastre del FAB, la apertura de un modal y una navegación en un Android de gama media (perfil de rendimiento en `chrome://inspect`).
4. Leer en `node_modules/next/dist/docs/` (según `AGENTS.md`) las guías de `template.tsx`, `next/font`, `next/dynamic`, `optimizePackageImports`, `viewTransition` y `reactCompiler` en Next 16 antes de usarlas.

**Criterio de salida:** documento con números de partida y carpeta de capturas.

### Fase 1 — Fundamentos: tokens, tipografía y tema sin parpadeo

Archivos: `app/globals.css`, `app/layout.tsx`, `providers/ThemeProvider.tsx`, `constants/motion.constants.ts`.

1. Añadir los tokens de la §3.2 (colores, estados suaves, radios, elevación por tema, easings, keyframes) y los estilos base de la §3.4.
2. `next/font` (Inter/Geist) aplicado en `<html>`; utilidad de cifras tabulares.
3. **Tema sin flash**: script inline en `<head>` que lee `localStorage["finance-app-theme"]` y pone la clase `dark` antes del primer pintado; `suppressHydrationWarning` en `<html>`. Misma clave y mismos valores que hoy.
4. Corregir la fuga del listener (`applyTheme` como función estable para add/remove) y memoizar el valor del contexto.
5. **Transición de tema suave**: `document.startViewTransition` si existe (Chrome/WebView lo soportan), con fallback inmediato; desactivada con movimiento reducido.
6. `themeColor` del viewport por tema (claro/oscuro) para que la barra del sistema acompañe.

**Criterio de salida:** sin cambios visibles salvo la fuente y el tema sin flash; capturas casi idénticas a la Fase 0.

### Fase 2 — Primitivos de UI (`components/ui/`) con la misma API

| Componente | Cambio |
|---|---|
| `Button` | Texto `primary-foreground` (arregla el contraste), `active:scale-[0.97]` con `MOTION_FAST`, `transition-[transform,background-color,box-shadow]` en vez de `colors`, el spinner de carga no cambia el ancho del botón, `rounded-[--radius-control]` |
| `IconButton` (nuevo) | Área táctil 44 px (visual 32–36 px con padding invisible), `aria-label` obligatorio; sustituye a los `Button size="sm" className="h-8 w-8 p-0"` |
| `Card` | Prop opcional `elevation` (`e1/e2/e3`) e `interactive` (hover/press). Borde más sutil en oscuro, `rounded-[--radius-card]` |
| `Input` / `Select` | Altura 44 px en móvil y 40 px en escritorio, anillo de foco dorado suave, transición de borde, error con fade-in del mensaje (sin sacudidas) |
| `Badge` | Solo tokens (`success-soft`, etc.); fuera `green-100`/`red-700`… |
| `Switch` | Pulgar con `--ease-spring`, track que funde el color |
| `Skeleton` | Shimmer con gradiente (`animate-shimmer`) en lugar de `pulse`; variantes por página |
| `ProgressBar` (nuevo) | `transform: scaleX()` + `transform-origin: left`; marcador de umbral opcional. Lo usan `BudgetProgress` y `GoalCard` |
| `AnimatedNumber` (nuevo) | Cuenta de A→B en ~400 ms con `requestAnimationFrame` usando el mismo `formatCurrency`; instantáneo con movimiento reducido |
| `SegmentedControl` (nuevo) | Indicador que se desliza (transform) entre opciones; lo usan las pestañas Gastos/Ingresos y los selectores de periodo |
| `Toast` | Entrada `toast-in` / salida `toast-out` con `usePresence`; swipe para descartar en móvil; colores por tokens |
| `Modal` | Ver Fase 3 (se convierte en responsive: hoja en móvil, diálogo en escritorio) |
| `DataTable` | Filas esqueleto en vez de spinner, hover suave, paginación con `IconButton` |
| `EmptyState` | Fade-in + icono con fondo `primary-soft` |
| `Spinner` | Queda solo para acciones en curso dentro de botones; deja de usarse para cargar páginas |

**Criterio de salida:** todas las pantallas heredan la mejora sin tocar las páginas; capturas comparadas a mano y contraste revisado.

### Fase 3 — Superficies flotantes y shell de navegación

1. **`Modal` → hoja inferior en móvil / diálogo en escritorio** (misma API `isOpen/onClose/title/size`):
   - `usePresence` para la salida; backdrop con fade (sin blur en WebView o blur solo `@supports` + escritorio).
   - Móvil: sube desde abajo (`sheet-in`), asa de arrastre, **arrastrar hacia abajo para cerrar** (pointer events + transform, umbral en `motion.constants.ts`), respeta `safe-area-inset-bottom` y el teclado (`@capacitor/keyboard` ya está).
   - `use-scroll-lock` sobre `<main>` (no `body`), `use-focus-trap`, devolver el foco al cerrar. `useBackHandler` se mantiene igual.
2. **`MobileNav`**: drawer que se desliza (`translateX`) con backdrop en fade, salida animada, foco atrapado; indicador activo con transición. `NAV_ITEMS` pasa a `constants/navigation.constants.ts` y lo comparten `Sidebar` y `MobileNav`.
3. **`Sidebar`**: indicador activo como "píldora" que se desliza entre elementos (un único elemento posicionado con transform), hover sutil.
4. **`Header`**: fondo `surface` con 85 % de opacidad + blur solo en escritorio; borde inferior que aparece al hacer scroll (sombra `e1`).
5. **`FloatingMenu`** (mismo comportamiento):
   - En el ViewModel, la posición durante el arrastre vive en una `ref` y se aplica con `transform: translate3d()` dentro de `requestAnimationFrame`; el `setState` se hace **solo al soltar** (la interfaz `FloatingMenuViewModelReturn` solo crece).
   - Sin transición mientras se arrastra; al soltar, pequeño "asentamiento" con `--ease-spring`.
   - Salida animada de los ítems (orden inverso) y scrim con fade.
6. **Toasts**: se apilan **arriba-centro en móvil** (o encima del FAB) para no taparlo; abajo-derecha en escritorio.
7. **`OfflineBanner`** desliza desde arriba; **`BiometricLockScreen`** se desvanece al desbloquear; **`PersistGate`** muestra una pantalla de marca (logo + fondo del tema, igual que el splash nativo) en lugar del spinner.

**Criterio de salida:** abrir/cerrar modal, drawer, FAB y toasts a 60 fps en el perfil de Android; el botón atrás sigue cerrando en el mismo orden.

### Fase 4 — Rendimiento percibido: cero spinners al navegar

1. **Renderizado "stale-while-revalidate"** en las páginas: si hay datos en caché se muestran ya, y la recarga en segundo plano solo enciende un indicador discreto.
   - En cada ViewModel se **añaden** campos derivados, sin tocar thunks: `isInitialLoading = isLoading && items.length === 0` y `isRefreshing = isLoading && items.length > 0`.
   - Las páginas cambian `isLoading ? <Spinner/> : …` por `isInitialLoading ? <Skeleton…/> : …`.
2. **Barra de progreso superior fina** (dorada, 2 px) que aparece si `isRefreshing` dura más de 300 ms; un componente en el layout lee un selector agregado.
3. **`loading.tsx` con esqueletos con la forma real** de cada página (cabecera + tarjetas + lista), para que no haya saltos de layout al llegar el contenido.
4. **Transición de página**: `app/(dashboard)/template.tsx` (se vuelve a montar en cada navegación) con `animate-page-in` (fade + 8 px de desplazamiento). Opcional, tras validarlo en la documentación de Next 16: `experimental.viewTransition` + `<ViewTransition>` de React para transiciones compartidas.
5. Gráficos: contenedor con alto fijo igual al del esqueleto (CLS = 0).

**Criterio de salida:** volver a una página ya visitada muestra el contenido al instante, sin spinner. CLS < 0.05.

### Fase 5 — Rendimiento real

1. **Carga diferida de Recharts** con `next/dynamic(() => import(...), { ssr: false, loading: ChartSkeleton })` en Dashboard y Reports.
2. `next.config.ts`: `experimental.optimizePackageImports: ["lucide-react", "recharts", "date-fns"]` (comprobar en la documentación de Next 16 si ya viene por defecto).
3. **Transacciones**:
   - Un solo modal de edición y uno de borrado **a nivel de página** (`editingExpense` / `deletingExpense` como estado de UI); `ExpenseRowActions` pasa a ser solo los dos botones. Mismo flujo, mismos textos, mismos callbacks.
   - `columns` memoizado; filas extraídas a un `TransactionListItem` con `React.memo`.
   - Renderizar solo la lista **o** la tabla según `use-media-query` (con la lista por defecto para el primer pintado móvil).
4. **Selectores granulares** en los ViewModels (`useAppSelector(s => s.expenses.items)` …, o `shallowEqual`) para no re-renderizar con cambios irrelevantes. La interfaz de retorno no cambia.
5. `content-visibility: auto` + `contain-intrinsic-size` en listas largas (`ExpenseListTable` de Reports, `RecurringList`, `TransferList`).
6. Imágenes: `priority` en el logo de login y del sidebar, tamaños correctos.
7. Opcional (medir antes/después): **React Compiler** (`reactCompiler: true` en Next 16) para memoización automática; requiere `babel-plugin-react-compiler` y validarlo con `--webpack`.

**Criterio de salida:** −X % de JS inicial en `/` respecto a la Fase 0 (el objetivo se fija con los números reales), INP < 200 ms al teclear en filtros y al abrir modales.

### Fase 6 — Rediseño visual por pantalla (mismo contenido, mejor composición)

Orden sugerido por impacto: Dashboard → Transacciones → Presupuestos → Cuentas → Metas → Reportes → resto.

| Pantalla | Propuesta |
|---|---|
| **Dashboard** | "Hero" con el gasto del mes en tamaño `display` + `AnimatedNumber` + chip de tendencia (▲/▼ vs mes anterior). Las 4 `SummaryCard` pasan a una fila deslizable horizontal en móvil (scroll-snap) y a una cuadrícula en escritorio. Las tarjetas entran escalonadas (40 ms). Lista "Recientes" con `TransactionListItem` |
| **Transacciones** | `SegmentedControl` Gastos/Ingresos con indicador deslizante; filtros como chips + hoja de filtros en móvil; cabecera de página fija con sombra al hacer scroll; agrupación visual por día solo como separadores (misma consulta y paginación) |
| **Presupuestos** | `ProgressBar` con marcador del umbral de alerta; estado como chip (`ok/warning/exceeded` con tokens); `MonthSelector`/`WeekSelector` con flechas y el contenido desliza en la dirección del cambio; cuadrícula de cumplimiento con celdas redondeadas y tooltip |
| **Cuentas** | Tarjeta de total con borde/acento dorado sutil; cada cuenta con su color como barra lateral o avatar; checkbox sustituido visualmente por un `Switch` pequeño o un check animado (misma acción) |
| **Metas** | Progreso animado al entrar; estado completado con un pequeño destello dorado (una vez, respetando movimiento reducido) |
| **Reportes** | Tema de gráficos unificado: un `ChartTooltip` compartido, paleta coherente, ejes con formato compacto (`₡1.2M`), animación de entrada de Recharts afinada (duración 600 ms, `ease-out`) |
| **Categorías** | Cuadrícula de "tiles" con icono en círculo `color + 22` (ya existe), estados de pulsación |
| **Recurrentes / Transferencias** | `ListItem` común: icono, título, metadato, importe tabular a la derecha |
| **Ajustes** | Secciones agrupadas estilo ajustes nativos (lista con separadores, títulos de sección en `caption`) |
| **Login / Registro** | Fondo con un degradado radial dorado muy tenue detrás del logo, tarjeta del formulario con elevación `e2`, entrada en fade |

Componentes compartidos que nacen aquí: `TransactionListItem`, `ListItem`, `ChartTooltip`, `StatCard` (evolución de `SummaryCard`, misma API).

### Fase 7 — Microinteracciones y toque nativo

- Estados de pulsación (`Pressable`: scale 0.98 + fondo) en tarjetas y elementos de lista que ya son clicables.
- Háptica ligera (`hapticTap`, ya existe) en `SegmentedControl` y `Switch`; los toasts ya vibran según el tipo.
- Entradas escalonadas solo en la **primera** carga de una lista (no en cada refetch).
- **Fuera de alcance salvo aprobación explícita** (añaden comportamiento nuevo): deslizar para borrar/editar, pull-to-refresh, menú contextual con pulsación larga.

### Fase 8 — Accesibilidad, QA y cierre

1. Movimiento reducido verificado en todas las animaciones.
2. Contraste AA en ambos temas (en especial dorado sobre blanco: usar `gold-700` para texto dorado en claro).
3. Foco visible, trampa de foco y orden de tabulación en modales, hojas y drawer; `aria-expanded`/`aria-controls` en el FAB y el drawer.
4. Áreas táctiles ≥ 44 px.
5. Comparar las capturas con la Fase 0 (que nada haya cambiado de contenido) y las métricas (que todo haya mejorado).
6. Prueba completa en el APK (Capacitor): botón atrás, teclado sobre hojas, safe areas, biometría, notificaciones, accesos directos `/expenses?new=…`.
7. Actualizar `CLAUDE.md` → "Key Learnings" con las reglas nuevas (tokens, `usePresence`, solo transform/opacity, nada de `tailwindcss-animate`).

---

## 6. Checklist "no romper el alma" (para revisar en cada PR)

- [ ] Ningún thunk, slice, query de Supabase, migración o ruta de API modificado.
- [ ] Las interfaces `XxxViewModelReturn` solo han crecido.
- [ ] Las props de `components/ui/*` son compatibles hacia atrás.
- [ ] Mismos textos, mismos campos y en el mismo orden en los formularios.
- [ ] El primario sigue siendo `#f59e0b`; el modo oscuro sigue siendo casi negro.
- [ ] Nada se anima fuera de `transform`/`opacity` (excepto colores en hover).
- [ ] `prefers-reduced-motion` respetado.
- [ ] El botón atrás de Android cierra overlays en el mismo orden que antes.
- [ ] Archivos ≤ ~150 líneas, nombres y carpetas según `CLAUDE.md`.
- [ ] `npm run build` (con `--webpack`) pasa.

## 7. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Regresiones visuales sutiles en pantallas poco usadas | Capturas de la Fase 0 comparadas en cada PR |
| Animaciones que van bien en escritorio y mal en el WebView | Perfil en Android real en cada fase; sin blur y sin sombras animadas en móvil |
| El script de tema inline choca con la hidratación | `suppressHydrationWarning` solo en `<html>`; misma clave de `localStorage` |
| La hoja inferior y el teclado de Android | Usar los eventos de `@capacitor/keyboard` (ya instalado) y `100dvh`; probar con `ExpenseForm` |
| Mover los modales de `ExpenseRowActions` a la página cambia el flujo | Mismo `ExpenseForm`, mismos callbacks y toasts; solo cambia dónde vive el estado `isOpen` |
| Las funciones experimentales de Next 16 (`viewTransition`, React Compiler) | Opcionales, detrás de medición, y solo tras leer `node_modules/next/dist/docs/` |
| El cambio de texto blanco → negro en el botón primario se percibe como un cambio de identidad | Es lo que ya usa la navegación activa; decisión a validar con una captura antes/después en la Fase 2 |

## 8. Métricas de éxito

| Métrica | Objetivo |
|---|---|
| Spinners de página al volver a una ruta con caché | **0** |
| CLS (Dashboard, Transacciones) | < 0.05 |
| INP (abrir modal, cambiar pestaña, filtrar) | < 200 ms |
| Arrastre del FAB / hoja / drawer en Android de gama media | 60 fps sostenidos, sin frames largos > 50 ms |
| JS inicial de `/` | Reducción medible respecto a la Fase 0 (Recharts diferido) |
| Contraste AA | 100 % de textos e iconos interactivos |
| Flash de tema al abrir | Eliminado |

## 9. Orden de PRs propuesto

1. `feat/design-foundations` — Fases 0 + 1
2. `feat/design-primitives` — Fase 2
3. `feat/design-overlays-shell` — Fase 3
4. `feat/design-perceived-perf` — Fase 4
5. `feat/design-perf` — Fase 5
6. `feat/design-screens-dashboard-transactions` — Fase 6 (parte 1)
7. `feat/design-screens-rest` — Fase 6 (parte 2)
8. `feat/design-polish-a11y` — Fases 7 + 8

Las fases 1–3 ya cambian mucho la sensación de la app sin tocar ninguna página; las 4–5 eliminan la lentitud percibida; la 6 es donde el diseño evoluciona visiblemente.

## 10. Resultados de la implementación

Medido con `next build --webpack` + `next start` contra un Supabase simulado (mismos datos antes/después), Chromium headless.

| Métrica | Antes | Después |
|---|---|---|
| JS inicial de `/` (gzip) | 450.8 KB | **354.1 KB** (−21 %) |
| JS inicial de `/reports` (gzip) | 406.2 KB | **303.2 KB** (−25 %) |
| JS inicial de `/expenses`, `/accounts`, `/budgets` | ~337–343 KB | ~342–349 KB (+~5.5 KB por los primitivos nuevos) |
| CLS del Dashboard (escritorio) | 0.0117 | **0.0000** |
| CLS del Dashboard (móvil) | 0.0005 | **0.0000** |
| Indicador de carga al volver a una página ya cargada | Spinner | **Ninguno** (contenido en caché al instante) |

Decisiones tomadas durante la implementación:

- **Sin `viewTransition` ni React Compiler**: la documentación de Next 16 desaconseja `viewTransition` en producción; las transiciones de página usan `template.tsx`. El React Compiler queda como mejora opcional futura.
- **`optimizePackageImports` no se añadió**: Next 16 ya optimiza `lucide-react`, `date-fns` y `recharts` por defecto.
- **Selectores granulares**: no hizo falta. Los ViewModels seleccionan el slice completo, que solo cambia de referencia cuando cambia su contenido, así que no había re-renders de más.
- **Categorías** se mantienen como lista (no cuadrícula): con edición, borrado y dos insignias por fila, la lista es más clara en móvil.
- **Transacciones**: sin agrupar por día, porque el orden lo elige el usuario (fecha o importe) y los separadores por día solo tendrían sentido ordenando por fecha.
- **Botón primario**: texto oscuro sobre el dorado (antes blanco, contraste ≈ 2.1:1), igual que la navegación activa.
- **Corrección de un bug existente**: al arrastrar el botón flotante en vertical se movía en sentido contrario al dedo.
- Fuera de alcance, como indicaba la §5 (Fase 7): deslizar para borrar, pull-to-refresh y pulsación larga.
- No se pudo perfilar en un Android físico desde este entorno: queda pendiente verificar 60 fps en dispositivo (FAB, hoja inferior, drawer).
