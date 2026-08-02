import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList, Table } from '../components/Prose';

const LAYOUT_PRINCIPAL = [
  { ctx: 'Sidebar', d: 'Anchura 260px. Sticky. Glass permitido solo si es flotante. Resaltado accent en sección activa.' },
  { ctx: 'Topbar', d: 'Sticky. Altura 56-64px. Translúcido (Premium Glass). Logo + búsqueda + notificaciones + avatar.' },
  { ctx: 'Shell', d: 'Envolvente de toda la app. Container max-w-[1400px]. Padding horizontal space-5 mobile, space-8 desktop.' },
  { ctx: 'Workspace', d: 'Área de contenido principal. Min-w-0 flex-1. Padding vertical space-6.' },
  { ctx: 'Content', d: 'Outlet del router. Cada página renderiza aquí. Header (PageHeader) + secciones.' },
  { ctx: 'Footer', d: 'Dentro del ShellLayout. Border-top. Información secundaria + links legales.' },
];

const SIDEBAR = [
  { ctx: 'Anchura', d: '260px desktop. Oculta < md (768px). Drawer en su lugar.' },
  { ctx: 'Estados', d: 'Default, hover (bg surface-2), active (border-left accent), disabled.' },
  { ctx: 'Glass permitido', d: 'Si la sidebar es flotante y no pegada al borde. No en sidebar fija.' },
  { ctx: 'Glass no permitido', d: 'Sidebar fija tradicional. Es superficie mate por defecto.' },
];

const TOPBAR = [
  { ctx: 'Glass', d: 'Permitido. Backdrop blur 12-16px, opacity 70-80%.' },
  { ctx: 'Botones', d: 'Ghost por defecto. Solo el menú móvil y el avatar tienen fondo explícito.' },
  { ctx: 'Buscador', d: 'Centered o derecha. Trigger de Command Palette (Cmd/Ctrl+K).' },
  { ctx: 'Usuario', d: 'Avatar a la derecha. Dropdown con perfil, settings, logout.' },
  { ctx: 'Notificaciones', d: 'Icon button a la derecha. Drawer al activarse.' },
];

const DASHBOARD = [
  { id: 'kpis', t: 'KPIs', d: 'Grid 4 columnas desktop / 2 tablet / 1 mobile. eyebrow + número grande + delta.' },
  { id: 'actividad', t: 'Actividad', d: 'Activity Feed cronológico. Avatar + nombre + acción + timestamp.' },
  { id: 'departamentos', t: 'Departamentos', d: 'Grid de Department Cards. Status badge + health dot.' },
  { id: 'timeline', t: 'Timeline', d: 'Eventos recientes. Click → detalle de orquestación.' },
  { id: 'ia', t: 'Estado IA', d: 'Status del Executive Director y agentes. Última actividad.' },
];

const EXEC_ROOM = [
  { id: 'kpis', t: 'KPIs', d: 'Departamentos activos, orquestaciones, success rate, bottlenecks.' },
  { id: 'orquestaciones', t: 'Orquestaciones', d: 'Lista de cards con título, status, progreso, botón cancelar.' },
  { id: 'timeline', t: 'Timeline', d: 'Bus messages + step transitions + eventos de orquestación.' },
  { id: 'cuellos', t: 'Cuellos de botella', d: 'Departamentos con tareas atrasadas. Priorizado por severidad.' },
  { id: 'health', t: 'Health', d: 'Status por departamento (healthy, degraded, unhealthy).' },
];

const DEPARTMENT = [
  { id: 'header', t: 'Header', d: 'Nombre + descripción corta + status badge + acciones (activar/desactivar).' },
  { id: 'tabs', t: 'Tabs', d: 'Overview, Agents, Tasks, Results. Tabs persistentes en localStorage.' },
  { id: 'content', t: 'Contenido', d: 'Panel activo. Cards apiladas con espaciado consistente.' },
  { id: 'config', t: 'Configuración', d: 'Formulario por departamento. Guardado explícito por sección.' },
  { id: 'results', t: 'Resultados', d: 'Lista de outputs producidos por el departamento. Filtros + sort.' },
];

const CHAT = [
  { id: 'lista', t: 'Lista de conversaciones', d: 'Drawer izquierda < lg. Sidebar persistente ≥ lg.' },
  { id: 'timeline', t: 'Timeline', d: 'Mensajes user/assistant en orden cronológico. Markdown renderizado.' },
  { id: 'input', t: 'Input', d: 'Fijo abajo. Textarea con Enter para enviar. Shift+Enter para nueva línea.' },
  { id: 'streaming', t: 'Streaming', d: 'Tokens aparecen progresivamente. Botón Stop mientras streamea.' },
  { id: 'estados', t: 'Estados', d: 'Idle, streaming, error. Cada uno con su copy y affordance.' },
];

const TABLES = [
  { id: 'glass', t: 'Glass', d: 'PROHIBIDO. Las tablas son superficie mate siempre.' },
  { id: 'tokens', t: 'Tokens', d: 'surface-2 + radius-md + line-2 border. Sin sombras.' },
  { id: 'hover', t: 'Hover', d: 'Fila completa a bg surface-2 en 120ms. Cursor pointer si es interactiva.' },
  { id: 'sort', t: 'Ordenación', d: 'Click en header ordena. Indicador visual (flecha) en la columna activa.' },
  { id: 'filtros', t: 'Filtros', d: 'Top bar encima de la tabla. Chips removibles. Clear all.' },
  { id: 'paginacion', t: 'Paginación', d: 'Footer con "Mostrando X-Y de Z". Controles prev/next.' },
];

const FORMS = [
  { id: 'inputs', t: 'Inputs', d: 'border 1px line, bg surface, radius-md, padding 12px. Label siempre visible.' },
  { id: 'textarea', t: 'Textarea', d: 'Mismo estilo. Rows por defecto 3. Resize vertical permitido.' },
  { id: 'select', t: 'Select', d: 'Nativo con el mismo lenguaje visual. Custom dropdown cuando el set de opciones > 7.' },
  { id: 'checkbox', t: 'Checkbox', d: 'h-4 w-4, accent color cuando activo, border line cuando inactivo.' },
  { id: 'radio', t: 'Radio', d: 'Igual que checkbox. Agrupados con fieldset + legend.' },
  { id: 'switch', t: 'Switch', d: 'Estado persistente. Track 22x44, knob 18x18. Acento cuando activo.' },
  { id: 'errores', t: 'Errores', d: 'aria-invalid + texto rojo debajo del input. Nunca solo color.' },
  { id: 'estados', t: 'Estados', d: 'Default, focus, error, disabled, loading. Cada uno explícito.' },
];

const SETTINGS = [
  { id: 'layout', t: 'Layout', d: 'Tabs verticales en desktop / top tabs en mobile. Una sección a la vez.' },
  { id: 'secciones', t: 'Secciones', d: 'Perfil / Apariencia / Idioma / Notificaciones / Seguridad.' },
  { id: 'guardado', t: 'Guardado', d: 'Por sección. Botón Guardar explícito por bloque. Sin autoguardado en perfil.' },
  { id: 'confirmaciones', t: 'Confirmaciones', d: 'Toast en éxito. Dialog en acciones destructivas (eliminar cuenta).' },
];

const ONBOARDING = [
  { id: 'stepper', t: 'Stepper', d: 'Indicador de progreso arriba. 3-5 pasos máximo. Cada paso numerado.' },
  { id: 'wizard', t: 'Wizard', d: 'Una pantalla por paso. Card central. Botones Atrás / Siguiente / Completar.' },
  { id: 'persistencia', t: 'Persistencia', d: 'Cada "Siguiente" guarda en backend. Refresh no pierde datos.' },
  { id: 'botones', t: 'Botones', d: 'Atrás ghost / Siguiente primary / Completar primary con icono check.' },
  { id: 'estados', t: 'Estados', d: 'Loading en submit. Errores inline. Confirmación al completar.' },
];

const EMPTY = [
  { id: 'good', t: 'Buenas prácticas', d: 'Iconografía opcional + título + descripción + CTA. Nunca solo icono.' },
  { id: 'bad', t: 'Malas prácticas', d: 'Empty state sin CTA. Empty state sin copy. Spinner que parece empty state.' },
];

const CARDS = [
  { id: 'kpi', t: 'KPI Card', d: 'surface + eyebrow + número grande + delta opcional + sparkline opcional.' },
  { id: 'department', t: 'Department Card', d: 'surface + status badge + nombre + descripción + acciones.' },
  { id: 'executive', t: 'Executive Card', d: 'Para agentes y Director. Avatar/icono + nombre + rol + status.' },
  { id: 'document', t: 'Document Card', d: 'Icono + filename + tamaño + fecha + acciones (download, delete).' },
  { id: 'memory', t: 'Memory Card', d: 'Para Corporate Memory. file_key + title + version + updated_at.' },
  { id: 'settings', t: 'Settings Card', d: 'Sección de settings. Title + descripción + contenido del formulario.' },
];

const TIMELINE = [
  { id: 'eventos', t: 'Eventos', d: 'Avatar del actor + acción + contexto + timestamp relativo.' },
  { id: 'iconografia', t: 'Iconografía', d: 'Icono por tipo (bus.message, step.completed, orchestration.created).' },
  { id: 'estados', t: 'Estados', d: 'Default, hover (reveal actions), loading skeleton, error con retry.' },
];

const MEMORY = [
  { id: 'visualizacion', t: 'Visualización', d: 'Lista de ficheros con file_key, title, version, updated_at.' },
  { id: 'versionado', t: 'Versionado', d: 'Mostrar versión actual. Click → ver historial de cambios si se requiere.' },
  { id: 'good', t: 'Buenas prácticas', d: 'Agrupar por categoría. Permitir búsqueda. Marcar ficheros regenerados.' },
];

const ANALYTICS = [
  { id: 'graficos', t: 'Gráficos', d: 'Líneas para tendencias, barras para comparativas, donut para proporciones.' },
  { id: 'tablas', t: 'Tablas', d: 'Sin glass. Hover surface-2. Sort por columnas. Filtros arriba.' },
  { id: 'indicadores', t: 'Indicadores', d: 'KPI tile + sparkline + delta. Sentido del cambio claro (verde/rojo).' },
];

const RESPONSIVE = [
  { id: 'desktop', t: 'Desktop', d: '≥ 1024px. Sidebar visible. Topbar completo. Multi-column grids.' },
  { id: 'tablet', t: 'Tablet', d: '768-1023px. Sidebar oculta. Drawer. Grids 2 columnas.' },
  { id: 'mobile', t: 'Mobile', d: '< 768px. Single column. Bottom navigation si > 5 secciones. CTAs apilados.' },
];

const PERFORMANCE = [
  { id: 'lcp', t: 'LCP', d: '≤ 2.5s. Preload de fuentes críticas. Lazy load de imágenes below the fold.' },
  { id: 'cls', t: 'CLS', d: '≤ 0.1. Reservar tamaño de cards e imágenes. Sin contenido inyectado asíncrono.' },
  { id: 'ttfb', t: 'TTFB', d: '≤ 600ms. SSR o prerender para landing. SPA para aplicación autenticada.' },
  { id: 'bundle', t: 'Bundle', d: 'Code splitting por ruta. Lazy load de páginas. Chunks < 500kB.' },
];

const CHECKLIST = [
  'DNA — todos los componentes provienen del catálogo documentado.',
  'Tokens — ningún valor arbitrario en CSS, Tailwind config o inline styles.',
  'Premium Glass — aplicado solo donde la regla 90/10 lo permite.',
  'Motion — duraciones del DNA (120/200/320ms). Sin animaciones inventadas.',
  'Responsive — desktop, tablet, mobile sin overflow ni scroll horizontal.',
  'Accessibility — WCAG 2.1 AA. Focus visible. Contraste mínimo. Keyboard completo.',
  'Performance — LCP ≤ 2.5s, CLS ≤ 0.1, TTFB ≤ 600ms, Lighthouse ≥ 95.',
  'Build — sin warnings de Vite. Typecheck sin errores.',
  'Typecheck — tsc --noEmit limpio.',
  'Sin componentes inventados — todo el UI viene del DNA o se documenta primero.',
];

export function ApplicationGuidelinesPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Company · Application Guidelines"
        title="Application Guidelines"
        lead="Manual oficial para construir cualquier aplicación Deptartify. La aplicación no impresiona. La aplicación trabaja."
      />

      <Section title="Filosofía">
        <p>
          Una aplicación Deptartify es una herramienta profesional. No es un
          portfolio. No es una demo. No es una plantilla Tailwind. Debe
          transmitir rigor, profundidad y continuidad.
        </p>
        <Callout tone="rule" title="Regla">
          <p>
            Si una vista parece marketing, se rehace. Una aplicación Deptartify
            no vende; ejecuta. La estética es consecuencia de la ejecución
            correcta, no un objetivo.
          </p>
        </Callout>
      </Section>

      <Section title="Layout principal">
        <Table rows={[['Zona', 'Función'], ...LAYOUT_PRINCIPAL.map((l) => [l.ctx, l.d])]} />
      </Section>

      <Section title="Sidebar">
        <Table rows={[['Aspecto', 'Regla'], ...SIDEBAR.map((s) => [s.ctx, s.d])]} />
      </Section>

      <Section title="Topbar">
        <Table rows={[['Elemento', 'Regla'], ...TOPBAR.map((t) => [t.ctx, t.d])]} />
      </Section>

      <Section title="Dashboard">
        <Table rows={[['Bloque', 'Regla'], ...DASHBOARD.map((d) => [d.t, d.d])]} />
      </Section>

      <Section title="Executive Room">
        <Table rows={[['Bloque', 'Regla'], ...EXEC_ROOM.map((e) => [e.t, e.d])]} />
      </Section>

      <Section title="Department Pages">
        <Table rows={[['Bloque', 'Regla'], ...DEPARTMENT.map((d) => [d.t, d.d])]} />
      </Section>

      <Section title="Chat">
        <Table rows={[['Elemento', 'Regla'], ...CHAT.map((c) => [c.t, c.d])]} />
      </Section>

      <Section title="Tables">
        <Table rows={[['Aspecto', 'Regla'], ...TABLES.map((t) => [t.t, t.d])]} />
        <Callout tone="warn" title="Prohibido">
          <p>
            Las tablas nunca usan Premium Glass. Es la superficie con mayor
            densidad de información; el glass destruiría la legibilidad.
          </p>
        </Callout>
      </Section>

      <Section title="Formularios">
        <Table rows={[['Elemento', 'Regla'], ...FORMS.map((f) => [f.t, f.d])]} />
        <p className="mt-4 text-sm muted">
          Ver <a className="text-accent hover:opacity-80" href="/design-system/forms">Forms</a>{' '}
          para la cobertura completa con accesibilidad y ejemplos.
        </p>
      </Section>

      <Section title="Settings">
        <Table rows={[['Aspecto', 'Regla'], ...SETTINGS.map((s) => [s.t, s.d])]} />
      </Section>

      <Section title="Onboarding">
        <Table rows={[['Aspecto', 'Regla'], ...ONBOARDING.map((o) => [o.t, o.d])]} />
      </Section>

      <Section title="Empty States">
        <Table rows={[['Categoría', 'Regla'], ...EMPTY.map((e) => [e.t, e.d])]} />
      </Section>

      <Section title="Cards">
        <Table rows={[['Tipo', 'Regla'], ...CARDS.map((c) => [c.t, c.d])]} />
      </Section>

      <Section title="Timeline">
        <Table rows={[['Aspecto', 'Regla'], ...TIMELINE.map((t) => [t.t, t.d])]} />
      </Section>

      <Section title="Corporate Memory">
        <Table rows={[['Aspecto', 'Regla'], ...MEMORY.map((m) => [m.t, m.d])]} />
      </Section>

      <Section title="Analytics">
        <Table rows={[['Bloque', 'Regla'], ...ANALYTICS.map((a) => [a.t, a.d])]} />
      </Section>

      <Section title="Glass">
        <p>
          Premium Glass se aplica exactamente como se documenta en{' '}
          <a className="text-accent hover:opacity-80" href="/brand/premium-glass">Premium Glass</a>.
          En una aplicación Deptartify el glass aparece en:
        </p>
        <BulletList
          items={[
            'Topbar (translúcido con backdrop blur).',
            'Sidebar flotante (cuando se usa esa variante).',
            'Dropdown, context menu, command palette, modal, drawer, popover, tooltip.',
            'KPI tiles principales en Executive Room.',
          ]}
        />
        <p className="mt-3 text-sm muted">
          El resto de la aplicación es superficie mate. La regla 90/10 se
          cumple por defecto.
        </p>
      </Section>

      <Section title="Motion">
        <p>
          Toda animación proviene de los tokens de motion documentados. Ver{' '}
          <a className="text-accent hover:opacity-80" href="/brand/motion">Motion</a>{' '}
          para la base completa. Ningún agente introduce animaciones nuevas.
        </p>
      </Section>

      <Section title="Responsive">
        <Table rows={[['Breakpoint', 'Comportamiento'], ...RESPONSIVE.map((r) => [r.t, r.d])]} />
      </Section>

      <Section title="Accesibilidad">
        <BulletList
          items={[
            'WCAG 2.1 AA mínimo.',
            'Focus visible en todos los interactivos.',
            'Contraste mínimo 4.5:1 en texto normal, 3:1 en texto grande.',
            'Keyboard completo: Tab, Enter, Esc, Arrow keys.',
            'ARIA en icon buttons, modales, drawers, toasts.',
            'Reduced motion respetado globalmente.',
            'Tab order coherente con visual order.',
            'Skip-to-content en sidebar persistente.',
          ]}
        />
        <p className="mt-3 text-sm muted">
          Ver <a className="text-accent hover:opacity-80" href="/design-system/accessibility">Accessibility</a>{' '}
          para el checklist completo.
        </p>
      </Section>

      <Section title="Performance">
        <Table rows={[['Métrica', 'Objetivo'], ...PERFORMANCE.map((p) => [p.t, p.d])]} />
      </Section>

      <Section title="Checklist final">
        <p>
          La aplicación solo se aprueba si cumple TODOS los puntos:
        </p>
        <ul className="mt-4 space-y-2">
          {CHECKLIST.map((c) => (
            <li key={c} className="flex gap-3 text-sm text-fg-3">
              <span aria-hidden="true" className="mt-0.5 inline-block h-4 w-4 shrink-0 border border-line rounded-sm" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <Callout tone="rule" title="Aprobación">
          <p>
            Una aplicación Deptartify sin los 10 puntos del checklist no es
            apta para producción. Se corrige hasta cumplirlos.
          </p>
        </Callout>
      </Section>

      <Section title="Antes de empezar">
        <p>
          Antes de construir cualquier vista nueva:
        </p>
        <BulletList
          items={[
            'Lee el <a href="/contract" class="text-accent hover:opacity-80">AI Implementation Contract</a>.',
            'Comprueba el <a href="/design-system/components" class="text-accent hover:opacity-80">catálogo de componentes</a>. Si falta algo, se documenta primero.',
            'Revisa el <a href="/design-system/layouts" class="text-accent hover:opacity-80">catálogo de layouts</a>. Elige uno antes de diseñar el tuyo.',
            'Verifica el <a href="/design-system/tokens" class="text-accent hover:opacity-80">catálogo de tokens</a>. Ningún valor arbitrario.',
            'Si vas a usar glass, relee <a href="/brand/premium-glass" class="text-accent hover:opacity-80">Premium Glass</a>.',
          ]}
        />
      </Section>
    </>
  );
}
