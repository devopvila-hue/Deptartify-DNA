# Deptartify DNA — Changelog

Este changelog documenta la evolución del manual oficial. Lo que está cerrado,
lo que está abierto, lo que viene.

Formato: `YYYY-MM-DD — Título — Resumen`.

---

## 2026-08-02 — v0.8 — Provisioning Engine Bible

Documentación funcional del motor que materializa cada orden del
Marketplace. Cierra la capa de runtime al definir el contrato que el
sistema operativo respeta cuando despliega o suspende un departamento.

**Añadido:**

- Página `/company/provisioning-engine` — **Provisioning Engine Bible**,
  27 secciones contractuales + Resumen ejecutivo:
  1. Qué es (materializador único de órdenes del Marketplace).
  2. Qué NO es (no es instalador genérico, no es CI/CD, no es servidor
     de apps, no decide sin aprobar, no opera sin Change Management).
  3. Filosofía (compromiso, auditoría, idempotencia, dependencia de
     aprobación humana, respeto a AI Contract y Bibles, cloud-agnostic).
  4. **Flujo completo** — Cliente → Marketplace → Provisioning Engine →
     Golden Image → Empresa operativa.
  5. **Provisioning Lifecycle** — 11 estados: Requested → Validating →
     Planning → Provisioning → Configuring → Verifying → Ready →
     Operational → Updating → Suspended → Destroyed.
  6. **Organización** — Tenant, Empresa, Owner, IDs (3 IDs por
     recurso), Auditoría.
  7. **Dominios** — cliente.deptartify.com, empresa.deptartify.com,
     portal.empresa.com, ia.empresa.com, agents.empresa.com, SSL,
     DNS.
  8. **Golden Image** — selección determinista, versionada por
     Bible, rollback reproducible.
  9. **Base de datos** — aislamiento por tenant, RLS, esquema
     versionado, backups cifrados, PITR, replicación según tier.
  10. **Storage** — object storage cifrado, versionado, retención
      coherente con Compliance, metadatos auditables.
  11. **OpenCloud Runtime** — contenedor-nativo, inmutable,
      auto-recuperación, observabilidad completa, aislamiento de red.
  12. **Executive Director** — cliente estricto del motor; nunca lo
      invoca directamente.
  13. **Department Installation** — Manager, Employees, Corporate
      Memory, Quick Actions, KPIs, Licencias.
  14. **Applications** — Twenty CRM, ERPNext, Plane, OpenProject,
      Documenso, n8n, Coolify, Mautic, Plausible.
  15. **Connectors** — declarativos, aislados por tenant, validados y
      auditados.
  16. **AI Providers** — agnóstico, API keys del cliente, cifrado,
      validación, fallback declarado.
  17. **MCP** — registro, validación previa a admisión, versionado
      semántico coherente con la Bible.
  18. **Corporate Memory** — Empresa, Executive, Departments,
      Managers, Employees.
  19. **Quick Actions** — ningún chat vacío tras Operational.
  20. **Health Checks** — DB, Runtime, Managers, Departments,
      Applications, Connectors, AI, SSL, DNS, Storage.
  21. **Licencias** — activación, suspensión, reactivación
      reversible.
  22. **Actualizaciones** — menores sin downtime, MAJOR con ventana
      y rollback probado, canary opcional.
  23. **Rollback** — plan obligatorio, retención de versiones,
      rollback selectivo por componente.
  24. **Auditoría** — identificador único de orden, log dedicado
      separado del log de agentes, exportación cifrada.
  25. **Observabilidad** — logs estructurados con correlación,
      métricas por departamento, trazas distribuidas, alertas sin
      spam.
  26. **Escalabilidad** — compromisos por escala (1, 10, 100, 1000+).
  27. **Visión futura** — Compose, Coolify, Kubernetes, VM, bare
      metal, NAS o Edge; misma Biblia, misma operativa.

- Entrada en `nav.ts` con carga perezosa bajo el grupo Company.
- Entrada en `sitemap.xml` con prioridad 0.9 (alta — referencia
  operativa del motor).
- Nuevo bloque dedicado **Provisioning Engine** en OverviewPage,
  entre Marketplace y Source of Truth, con CTA principal a la Bible.
- Acceso rápido desde OverviewPage a
  `/company/provisioning-engine`.
- CTA destacado en la sección Source of Truth junto a Executive
  Director y Marketplace Bible.
- Destacado nuevo en la grid `Destacados` con copy corto.

**Sin cambios:**

- Paleta cerrada (#000000 + #CCFF00).
- Familia tipográfica (Inter).
- Componentes existentes.
- Identidad visual.
- Premium Glass.
- AI Contract.
- Executive Director Bible (v0.5).
- Las 15 Department Bibles (v0.6).
- Marketplace Bible (v0.7).
- Cualquier ruta o comportamiento del DNA existente.

---

## 2026-08-02 — v0.7 — Department Marketplace Bible

Documentación funcional del Marketplace interno con el que OpenCloud
instala, licencia, suspende y amplía departamentos completos. Cierra el
ciclo de la capa operativa al definir el sistema que materializa las
Department Bibles.

**Añadido:**

- Página `/company/marketplace` — **Department Marketplace Bible**, 20
  secciones funcionales:
  1. Qué es (problema que resuelve, propuesta, razón de ser).
  2. Qué NO es (no vende agentes, modelos, prompts ni automatizaciones
     sueltas; vende departamentos completos).
  3. Filosofía (Deptartify vende capacidad, OpenCloud la instala, cada
     departamento es un equipo de trabajo completo).
  4. **Department Catalog** — ficha canónica con 12 campos obligatorios
     (nombre, descripción, categoría, versión, licencia, manager,
     empleados IA, conectores, skills, applications, dependencias,
     requisitos).
  5. **Department Lifecycle** — 10 estados: Available → Installed →
     Licensed → Provisioned → Configured → Onboarding → Ready →
     Active → Suspended → Removed.
  6. **Instalación** — flujo lineal de 8 pasos (Marketplace → Compra →
     Provisioning Engine → Manager → Employees → Corporate Memory →
     Quick Actions → Departamento operativo).
  7. **Licencias** — Starter, Professional, Business, Enterprise con
     filosofía de capacidad, sin pricing público.
  8. **Evolución** — un departamento sube de licencia sumando capacidad,
     nunca sustituye lo existente.
  9. **Suspensión** — al expirar la licencia el departamento pasa a
     Suspended: configuración, memoria, workflows, historial y agentes
     se conservan. Renovación reversible.
  10. **Department Manager** — un único manager por departamento;
      Executive Director interactúa únicamente con managers.
  11. **Employees** — empleados IA pertenecen al manager, nunca se
      venden individualmente.
  12. **Connectors** — papel y ejemplos (Google, Microsoft, Slack,
      GitHub, Stripe, HubSpot, Twenty CRM, Salesforce, Pipedrive).
  13. **Skills** — capacidades reutilizables (OCR, Vision, Speech, SEO,
      Translation, Summaries, Reasoning, Sentiment, Classification,
      Retrieval, Embeddings, Tool use).
  14. **Applications** — productos completos (Twenty CRM, ERPNext,
      Plane, OpenProject, Evolution API, Cal, Documenso, Mattermost,
      n8n, Coolify, Mautic, Plausible).
  15. **Provisioning Engine** — contrato funcional de 7 etapas (recibe,
      valida, reserva, despliega, aplica, notifica, mantiene).
  16. **Golden Image** — imagen base inmutable por versión de
      departamento; misma Bible activa = misma Golden Image activa.
  17. **Quick Actions** — ningún departamento entregado por el
      Marketplace arranca sin Quick Actions visibles.
  18. **Executive Director** — interacción con el Marketplace:
      recomendaciones explícitas de departamento nuevo, upgrade,
      aplicaciones, skills. Sin auto-instalación.
  19. **Pricing Philosophy** — vende departamentos, no IA; sin
      facturación por tokens, prompts o uso de modelo.
  20. **Visión futura** — catálogo navegable, instalación con un clic,
      empresa operativa sin integraciones manuales.

- Entrada en `nav.ts` con carga perezosa junto al grupo Company.
- Entrada en `sitemap.xml` con prioridad 0.9 (alta — referencia
  operativa del Marketplace).
- Nuevo bloque dedicado **Marketplace** en OverviewPage entre
  Department Bibles y Source of Truth, con CTA principal a la Bible.
- Acceso rápido desde OverviewPage a `/company/marketplace`.
- CTA destacado en la sección Source of Truth junto a Executive
  Director Bible.
- Destacado nuevo en la grid `Destacados` con copy corto.

**Sin cambios:**

- Paleta cerrada (#000000 + #CCFF00).
- Familia tipográfica (Inter).
- Componentes existentes.
- Identidad visual.
- Premium Glass.
- AI Contract.
- Executive Director Bible (v0.5).
- Las 15 Department Bibles (v0.6).
- Cualquier ruta o comportamiento del DNA existente.

---

## 2026-08-02 — v0.6 — Department Bibles

Se documenta la capa operativa de Deptartify. Cada departamento de la empresa
tiene ahora su propia Bible funcional: misma estructura, mismo contrato,
independiente del modelo de IA que la consuma.

**Añadido:**

- 15 Department Bibles publicadas bajo el grupo Company, todas con la misma
  estructura de 19 secciones funcionales (Qué es / Qué NO es / Objetivo /
  Responsabilidades / Qué puede hacer / Qué nunca hará / Cómo piensa /
  Proceso de decisión / Department Onboarding / Corporate Memory / Department
  Quick Actions / KPIs / Connectors compatibles / Skills compatibles /
  Applications compatibles / Delegación / Escalado / Comunicación / Checklist
  operativo):

  1. **Marketing** — `/company/departments/marketing` · genera demanda
     cualificada sobre la posición de marca declarada. ROI por canal,
     sincronización con Ventas y Customer Success.
  2. **Sales** — `/company/departments/sales` · convierte demanda en
     clientes cerrados con forecast honesto. Matriz de descuentos,
     capacidad operativa confirmada.
  3. **Customer Success** — `/company/departments/customer-success` · activa
     y retiene cuentas. Score de salud, QBR, expansión coordinada con
     Ventas.
  4. **Finance** — `/company/departments/finance` · salud financiera,
     presupuesto aprobado por área, conciliaciones, reporte ejecutivo sin
     errores.
  5. **HR** — `/company/departments/hr` · ciclo de vida del empleado con
     cumplimiento legal y privacidad innegociable.
  6. **Legal** — `/company/departments/legal` · reduce riesgo jurídico con
     plantillas, matriz de cláusulas y escalado a abogado externo cuando
     aplica.
  7. **Operations** — `/company/departments/operations` · salud agregada,
     provisioning con aprobación explícita, detección de departamentos
     nuevos.
  8. **IT** — `/company/departments/it` · infraestructura crítica, Change
     Management, RBAC, backups probados.
  9. **Analytics** — `/company/departments/analytics` · catálogo de
     métricas canónico, dashboards con linaje y lectura ejecutiva.
  10. **Product** — `/company/departments/product` · priorización por
      outcomes, roadmap transparente, validación con discovery.
  11. **Procurement** — `/company/departments/procurement` · compras con
      Compliance, Security y Finance como filtros obligatorios.
  12. **Compliance** — `/company/departments/compliance` · mapa
      regulatorio, catálogo de controles, evidencia y remediación.
  13. **Security** — `/company/departments/security` · protección CIA,
      gestión del riesgo, alineación con Compliance.
  14. **Data** — `/company/departments/data` · gobierno del dato con
      catálogo, linaje, calidad y acceso por necesidad.
  15. **AI Engineering** — `/company/departments/ai-engineering` · stack de
      IA con AI Contract como línea base, evaluación, observabilidad.

- **Department Quick Actions** — funcionalidad oficial documentada en las
  15 Bibles. Tras completar el onboarding, cada chat NUNCA aparece vacío,
  siempre muestra entre 4 y 6 acciones ejecutables (no prompts) que pueden
  lanzar workflows en n8n, utilizar Connectors, mover datos entre
  Applications o coordinar varios departamentos. Son generadas
  dinámicamente por el Executive Director a partir de la combinación de
  onboarding, KPIs, Corporate Memory, documentos, calendario, objetivos,
  tareas en curso y estado general de la empresa.

- **Department Onboarding** — documentado en las 15 Bibles. Cada
  departamento NO entra en estado Operativo hasta completar su
  onboarding. Para cada uno se documenta: información necesaria,
  herramientas, documentación, objetivos, KPIs e integraciones.

- **Bloque Department Bibles en OverviewPage** — nuevo bloque dedicado
  con acceso directo a las 15 Bibles, descripción del propósito y CTA de
  vuelta al Executive Director Bible.

- **Acceso rápido de OverviewPage** — las 15 nuevas entradas se añaden al
  listado de acceso rápido y a la grid de destacados con copy corto.

- **CTAs en Source of Truth** — entradas a Marketing Bible y AI
  Engineering Bible como referencia operativa al lado del Executive
  Director Bible.

- **Entradas en `sitemap.xml`** — 15 nuevas URL con prioridad 0.8
  (referencia operativa por departamento). Estructura XML válida.

- **Integración en `src/nav.ts`** — las 15 entradas se añaden al grupo
  Company con carga perezosa y rutas planas independientes, sin alterar
  la estructura previa ni el comportamiento del Sidebar.

**Sin cambios:**

- Paleta cerrada (#000000 + #CCFF00).
- Familia tipográfica (Inter).
- Componentes existentes.
- Identidad visual.
- Premium Glass.
- AI Contract.
- Cualquier ruta o comportamiento del DNA existente.
- Executive Director Bible (v0.5) — permanece como referencia y se enlaza
  explícitamente desde OverviewPage.

---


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

---

## 2026-08-02 — v0.9 — Current Visual Standard

**Decisión de producto:** el producto es ahora la fuente de verdad visual.
El DNA deja de ser un documento estático. Se convierte en un documento
vivo que evoluciona tras aprobación del Product Owner.

**Cambios:**

- **Acento oficial:** `#d8ff62` (sustituye a `#CCFF00`). Motivo:
  identidad más premium, menos agresiva, ya validada en producción.
- **Background oficial:** `#080908` (sustituye a `#000000`). Motivo:
  reduce fatiga visual, mejor profundidad, más elegante.
- **Tipografía oficial:** Fraunces (display) + Geist (sans) + Geist Mono
  (mono). Sustituye a "Inter única". Motivo: Fraunces aporta
  personalidad, Geist limpieza, combinación memorable para marca premium.
- **Principio nuevo:** "El producto es la fuente de verdad visual. Todo
  cambio validado durante Customer Zero sustituye automáticamente al
  estándar anterior del DNA tras aprobación del Product Owner."

Se añade la sección **"Current Visual Standard"** a la OverviewPage.
