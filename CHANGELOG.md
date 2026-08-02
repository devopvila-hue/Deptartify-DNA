# Deptartify DNA — Changelog

Este changelog documenta la evolución del manual oficial. Lo que está cerrado,
lo que está abierto, lo que viene.

Formato: `YYYY-MM-DD — Título — Resumen`.

---

## 2026-08-02 — v0.5 — Executive Director Bible

Comienza la documentación del comportamiento del producto. Este release añade
el documento funcional único sobre cómo piensa y opera el Executive Director
de Deptartify.

**Añadido:**

- Página `/company/executive-director` — **Executive Director Bible**, 15
  secciones operativas:
  1. Qué es y qué NO es.
  2. Responsabilidades (10 áreas).
  3. Lo que nunca hará (10 líneas rojas).
  4. Proceso de decisión (ciclo de 10 pasos).
  5. Delegación (delega / responde / coordina / escala).
  6. Corporate Memory (consulta / genera / actualiza / recomienda).
  7. Marketplace (connectors / skills / applications).
  8. Provisioning (4 pasos con aprobación humana).
  9. Department Onboarding (operativo solo tras completar).
  10. Department Quick Actions (4-6 acciones por departamento, ejemplos
      para Marketing, Ventas, Finanzas, RRHH, Legal, Operaciones).
  11. Proactividad (anticipación con base real).
  12. Comunicación (tono constante, 6 reglas).
  13. KPIs (7 indicadores agregados).
  14. Escalado (humano, aprobación, detención).
  15. Checklist pre-respuesta (8 puntos obligatorios).
- Entrada en `sitemap.xml` con prioridad 0.9 (alta — es referencia operativa).
- CTA en la sección Source of Truth de la home.
- Acceso directo desde el acceso rápido.
- Enlace explícito desde el AI Implementation Contract como documentación
  complementaria obligatoria.

**Sin cambios:**

- Paleta cerrada (#000000 + #CCFF00).
- Familia tipográfica (Inter).
- Componentes existentes.
- Identidad visual.
- Cualquier ruta o comportamiento del DNA.

---

## 2026-08-02 — v0.4 — Landing & Application Guidelines

Dos manuales oficiales nuevos que cierran el ciclo de construcción de cualquier
producto Deptartify. Con estos, cualquier IA puede construir una landing o una
aplicación completa sin inventar absolutamente nada.

**Añadido:**

- Página `/landing` — **Landing Guidelines**:
  - Filosofía: una landing vende. No explica. No entretiene.
  - Anatomía obligatoria de 9 secciones (Hero → Proof → Beneficios → Cómo
    funciona → Características → Capturas → FAQ → CTA Final → Footer).
  - Reglas detalladas del Hero, Navbar, CTAs, Secciones (cards, features,
    testimonials, pricing, FAQ, footer), Motion, Responsive, Glass,
    Accesibilidad, SEO, Performance.
  - Checklist final de 9 puntos para considerar terminada una landing.

- Página `/application` — **Application Guidelines**:
  - Filosofía: la aplicación no impresiona. La aplicación trabaja.
  - Layout principal (Sidebar, Topbar, Shell, Workspace, Content, Footer).
  - Cobertura de todas las vistas: Dashboard, Executive Room, Department
    Pages, Chat, Tables, Forms, Settings, Onboarding, Empty States, Cards
    (KPI, Department, Executive, Document, Memory, Settings), Timeline,
    Corporate Memory, Analytics.
  - Reglas específicas de Tables (glass prohibido), Forms, Settings,
    Onboarding.
  - Glass, Motion, Responsive, Accesibilidad, Performance.
  - Checklist final de 10 puntos para considerar aprobada una aplicación.

- Entradas en `sitemap.xml` para `/landing` y `/application`.
- Acceso rápido desde la home (OverviewPage) a las dos páginas nuevas.
- CTA destacado en la sección Source of Truth de la home.

**Sin cambios:**

- Paleta cerrada (#000000 + #CCFF00).
- Familia tipográfica (Inter).
- Componentes existentes.
- Identidad visual.

---

## 2026-08-02 — v0.3 — Enterprise visual language + AI Contract

Se añade el lenguaje visual definitivo de Deptartify y el contrato normativo
que todos los agentes deben respetar al trabajar sobre cualquier repositorio
Deptartify.

**Añadido:**

- Página `/brand/premium-glass` — Lenguaje visual **Premium Glass**:
  filosofía, regla 90/10 (90% superficie mate / 10% cristal), dónde se permite
  (top nav, sidebar flotante, dropdown, context menu, command palette, modal,
  drawer, popover, tooltip, KPI principales de Executive Room), dónde está
  prohibido (forms, tablas, chat, listas, settings, etc.), 10 tokens oficiales,
  implementación de referencia, errores comunes.
- Página `/contract` — **AI Implementation Contract**: Source of Truth,
  Component Policy (lista de nombres prohibidos), Token Policy (valores
  arbitrarios prohibidos), Color Policy (paleta cerrada), Design Policy
  (Material/Flowbite/shadcn sin aprobación), Component Creation Policy
  (orden de 5 pasos), Refactor Policy, Prompt Policy (plantilla obligatoria
  para invocar agentes), consecuencias de incumplimiento.
- Tokens Premium Glass añadidos a `/design-system/tokens`:
  `--glass-background`, `--glass-surface`, `--glass-border`, `--glass-opacity`,
  `--glass-blur`, `--glass-shadow`, `--glass-overlay`, `--glass-hover`,
  `--glass-focus`, `--glass-active`.
- Entradas en `sitemap.xml` para `/brand/premium-glass` y `/contract`.
- Enlace destacado al AI Contract desde la sección Source of Truth de la home.

**Sin cambios:**

- Paleta cerrada (#000000 + #CCFF00). Cero colores nuevos.
- Familia tipográfica (Inter). Cero sustituciones.
- Componentes existentes. Cero modificaciones.
- Identidad visual. Cero reinterpretaciones.

---

## 2026-08-02 — v0.2 — Source of Truth activado

Deptartify-DNA pasa a ser la única referencia oficial del diseño para todos
los repositorios Deptartify. A partir de esta versión, ningún agente puede
inventar componentes, tokens, layouts o copy fuera de este manual.

**Añadido:**

- Página `/design-system/components` — Catálogo de 50+ componentes con estado
  (Documentado / Parcial / Pendiente).
- Página `/design-system/tokens` — 15 categorías de tokens (spacing, radius,
  border, shadow, opacity, animation, z-index, typography, breakpoints,
  container, grid, icon size, elevation, color, motion).
- Página `/design-system/layouts` — 10 layouts canónicos (Landing, Dashboard,
  Executive Room, Department, Chat, Settings, Authentication, Onboarding,
  Documentation, Responsive).
- Página `/design-system/accessibility` — Checklist WCAG 2.1 AA en 8 categorías
  (contraste, focus, keyboard, ARIA, reduced motion, headings, forms, tab
  order).
- Sección **Source of Truth** en OverviewPage y DesignSystemPage — regla de
  oro del manual.
- Anatomía canónica de documentación de componentes (Descripción, Cuándo
  usarlo, Cuándo NO usarlo, Variantes, Estados, Ejemplo, Buenas prácticas,
  Malas prácticas, Accesibilidad).

**Mejorado:**

- `ButtonsPage` — anatomía completa, código de ejemplo, buenas/malas prácticas.
- `FormsPage` — accesibilidad, buenas/malas prácticas.
- `CardsPage` — variantes, buenas/malas prácticas.
- `FeedbackPage` — cuándo usarlo/no, buenas/malas prácticas.
- `MotionPage` — patrones Hover/Focus, Loading, Transiciones (Drawer, Modal,
  Accordion, Toast) consolidados en tablas.
- `WritingPage` — tablas Sí/No para Buttons, Errors, Success, Empty States,
  Loading.

**Sin cambios:**

- Paleta cerrada (#000000 + #CCFF00). Cero colores nuevos.
- Familia tipográfica (Inter). Cero sustituciones.
- Identidad visual. Cero reinterpretaciones.

---

## 2026-08-02 — v0.1 — Manual oficial

Identidad visual cerrada, sistema de marca, design system, voz, producto y
arquitectura. Despliegue en Netlify. URL: https://docs.deptartify.com

Secciones publicadas: Brand (Logo, Colors, Typography, Iconography, Imagery,
Motion), Design System (Buttons, Forms, Cards, Navigation, Feedback), Voice
(Voice, Writing), Product (Product, Architecture, Security, QA), Company
(Company, Press kit, Changelog).
