import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Token, Callout, BulletList, Table } from '../components/Prose';

const HOVER_FOCUS = [
  { id: 'hover', t: 'Hover', d: 'Botones primarios: opacity 0.9 en 120ms ease-out. Cards: bg surface-2 en 120ms.' },
  { id: 'focus', t: 'Focus', d: 'Outline 2px accent aparece instantáneamente (no animado). Inputs: border fg en 120ms.' },
  { id: 'active', t: 'Active', d: 'Botones primarios: scale(0.97) en 80ms. No se anima el color.' },
  { id: 'disabled', t: 'Disabled', d: 'Sin transición. Cambio instantáneo a opacity 0.5.' },
];

const LOADING = [
  { id: 'spinner', t: 'Spinner', d: '16-20px, border-accent en arco rotando 1s linear infinite. Sin texto pulsante.' },
  { id: 'skeleton', t: 'Skeleton (V1.1)', d: 'Bloque surface-2 con animate-pulse. No se usa todavía.' },
  { id: 'progress', t: 'Progress bar (V1.1)', d: 'Barra horizontal con fill accent. Sin animación decorativa del fondo.' },
];

const TRANSITIONS = [
  { id: 'page', t: 'Page transition', d: 'NO se anima el cambio de página. Salto instantáneo. La continuidad la da el shell, no la animación.' },
  { id: 'drawer', t: 'Drawer', d: 'Slide 200ms ease-out. Backdrop fade 200ms ease-out.' },
  { id: 'modal', t: 'Modal', d: 'Fade + scale 0.96→1 en 200ms ease-out. Backdrop fade 200ms ease-out.' },
  { id: 'accordion', t: 'Accordion', d: 'Height auto en 200ms ease-in-out. Padding interno no se anima.' },
  { id: 'toast', t: 'Toast', d: 'Slide-in desde la derecha en 200ms ease-out. Slide-out al cerrar.' },
  { id: 'tabs', t: 'Tabs (V1.1)', d: 'Underline accent desliza en 200ms ease-out al cambiar tab.' },
];

export function MotionPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Brand · Motion"
        title="Motion"
        lead="Menos movimiento, más intención. Cada animación refuerza una decisión de interfaz; nunca decora."
      />

      <Section title="Tokens">
        <div className="surface-2 px-6 py-4">
          <Token name="duration-fast" value="120ms" />
          <Token name="duration-base" value="200ms" />
          <Token name="duration-slow" value="320ms" />
          <Token name="ease-out" value="cubic-bezier(0.16, 1, 0.3, 1)" />
          <Token name="ease-in-out" value="cubic-bezier(0.4, 0, 0.2, 1)" />
        </div>
      </Section>

      <Section title="Hover y focus">
        <Table
          rows={[
            ['Estado', 'Comportamiento'],
            ...HOVER_FOCUS.map((h) => [h.t, h.d]),
          ]}
        />
      </Section>

      <Section title="Loading">
        <Table
          rows={[
            ['Patrón', 'Descripción'],
            ...LOADING.map((l) => [l.t, l.d]),
          ]}
        />
      </Section>

      <Section title="Transiciones">
        <Table
          rows={[
            ['Patrón', 'Descripción'],
            ...TRANSITIONS.map((t) => [t.t, t.d]),
          ]}
        />
      </Section>

      <Section title="Cuándo animar">
        <BulletList
          items={[
            'Cambio de estado (hover, focus, abierto/cerrado).',
            'Aparición de un panel importante (drawer, modal).',
            'Una entrada discreta al cargar una página (fade-in opcional del contenido principal).',
            'Feedback de acción completada (toast, progress).',
          ]}
        />
      </Section>

      <Section title="Cuándo no animar">
        <Callout tone="warn" title="No animar">
          <BulletList
            items={[
              'Texto cambiando de tamaño o color al pasar el cursor.',
              'Tarjetas que aparecen una a una en cascada infinita.',
              'Glows que pulsan, partículas decorativas, parallax.',
              'Transiciones entre páginas completas.',
              'Animaciones que se repiten en bucle sin razón funcional.',
            ]}
          />
        </Callout>
      </Section>

      <Section title="Reduced motion">
        <p>
          Cuando <code className="font-mono text-sm">prefers-reduced-motion: reduce</code> está
          activo, todas las animaciones se reducen a 0.01ms. El sistema respeta la
          preferencia del usuario sin comprobar manualmente cada componente — el CSS global
          en <code className="font-mono text-sm">styles.css</code> lo hace por todos.
        </p>
        <Callout tone="rule" title="Regla">
          <p>
            Ningún componente debe overridear reduced-motion. Si un componente necesita
            un comportamiento específico, se discute antes de añadir lógica.
          </p>
        </Callout>
      </Section>
    </>
  );
}
