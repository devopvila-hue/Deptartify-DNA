# Deptartify DNA — Changelog

Este changelog documenta la evolución del manual oficial. Lo que está cerrado,
lo que está abierto, lo que viene.

Formato: `YYYY-MM-DD — Título — Resumen`.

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
