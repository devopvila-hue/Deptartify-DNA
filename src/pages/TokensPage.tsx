import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Token, Callout, BulletList, Table } from '../components/Prose';


export function TokensPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Tokens"
        title="Tokens"
        lead="Valores locked. Cero interpretaciones. Cada token existe por una razón y se aplica donde corresponde."
      />

      <Section title="Principio">
        <p>
          Los tokens son la frontera entre decisión y ejecución. Cambian la maquetación,
          no la composición. Componen la atmósfera, no el mensaje. Un token cambia →
          toda la superficie Deptartify se reescala coherentemente.
        </p>
        <Callout tone="rule" title="Regla">
          <p>
            Los tokens no se redefinen en cada producto. Se importan. Cualquier
            divergencia se considera un bug visual.
          </p>
        </Callout>
      </Section>

      <Section title="Spacing">
        <div className="surface-2 px-6 py-4">
          <Token name="space-1" value="4px" />
          <Token name="space-2" value="8px" />
          <Token name="space-3" value="12px" />
          <Token name="space-4" value="16px" />
          <Token name="space-5" value="20px" />
          <Token name="space-6" value="24px" />
          <Token name="space-8" value="32px" />
          <Token name="space-10" value="40px" />
          <Token name="space-12" value="48px" />
          <Token name="space-16" value="64px" />
        </div>
        <p className="mt-3 text-sm muted">
          Escala cerrada. Componentes usan space-2/3/4 para padding interno, space-6/8
          para separar bloques, space-12/16 para respirar secciones.
        </p>
      </Section>

      <Section title="Radius">
        <div className="surface-2 px-6 py-4">
          <Token name="--radius-sm" value="6px" />
          <Token name="--radius-md" value="10px" />
          <Token name="--radius-lg" value="14px" />
          <Token name="--radius-xl" value="20px" />
          <Token name="--radius-full" value="9999px" />
        </div>
        <BulletList
          items={[
            'Botones e inputs usan radius-md (10px).',
            'Cards y modales usan radius-lg (14px).',
            'Avatares y badges pill usan radius-full.',
            'Nunca se mezcla radius-md y radius-lg en la misma superficie.',
          ]}
        />
      </Section>

      <Section title="Border">
        <div className="surface-2 px-6 py-4">
          <Token name="border-width" value="1px" />
          <Token name="border-color-line-2" value="#1F1F1F" />
          <Token name="border-color-line" value="#404040" />
          <Token name="border-focus" value="2px solid var(--color-accent)" />
        </div>
        <p className="mt-3 text-sm muted">
          Hairline universal: 1px line-2 sobre surface y surface-2. La línea más fuerte
          (line) se reserva para separadores entre cards o zonas densas. El focus es la
          única excepción al grosor de 1px.
        </p>
      </Section>

      <Section title="Shadow">
        <div className="surface-2 px-6 py-4">
          <Token name="--shadow-soft" value="inset 0 1px 0 rgba(255,255,255,0.04) + 0 8px 24px -8px rgba(0,0,0,0.6)" />
          <Token name="--shadow-card" value="inset 0 1px 0 rgba(255,255,255,0.04) + 0 12px 32px -16px rgba(0,0,0,0.7)" />
          <Token name="shadow-none" value="(default)" />
        </div>
        <p className="mt-3 text-sm muted">
          Dos sombras. Punto. Soft acompaña a surface, card acompaña a modales y
          drawers. Cero glows, cero sombras de color, cero drop-shadow decorativas.
        </p>
      </Section>

      <Section title="Opacity">
        <div className="surface-2 px-6 py-4">
          <Token name="opacity-disabled" value="0.5" />
          <Token name="opacity-hover-accent" value="0.9" />
          <Token name="opacity-overlay" value="0.6" />
        </div>
        <p className="mt-3 text-sm muted">
          Disabled a 0.5 mantiene el texto legible. El accent baja a 0.9 en hover para
          señalar interactividad sin oscurecer el color. Overlays modales a 0.6 sobre
          backdrop negro.
        </p>
      </Section>

      <Section title="Animation & Motion">
        <div className="surface-2 px-6 py-4">
          <Token name="duration-fast" value="120ms" />
          <Token name="duration-base" value="200ms" />
          <Token name="duration-slow" value="320ms" />
          <Token name="ease-out" value="cubic-bezier(0.16, 1, 0.3, 1)" />
          <Token name="ease-in-out" value="cubic-bezier(0.4, 0, 0.2, 1)" />
        </div>
        <p className="mt-3 text-sm muted">
          Ver <a className="text-accent hover:opacity-80" href="/brand/motion">Motion</a> para
          el detalle de cuándo aplicar cada duración. Toda animación respeta
          prefers-reduced-motion.
        </p>
      </Section>

      <Section title="Z-index">
        <div className="surface-2 px-6 py-4">
          <Token name="z-base" value="0" />
          <Token name="z-sticky" value="20" />
          <Token name="z-dropdown" value="30" />
          <Token name="z-overlay" value="40" />
          <Token name="z-modal" value="50" />
          <Token name="z-toast" value="60" />
        </div>
        <BulletList
          items={[
            'Sticky: TopBar, sidebars, headers de tabla.',
            'Dropdown: menús contextuales, comboboxes, popovers.',
            'Overlay: backdrop de modales y drawers.',
            'Modal: contenido de modal y drawer.',
            'Toast: notificaciones siempre encima de todo.',
          ]}
        />
      </Section>

      <Section title="Typography">
        <div className="surface-2 px-6 py-4">
          <Token name="font-display" value="Inter, system-ui, sans-serif" />
          <Token name="font-sans" value="Inter, system-ui, sans-serif" />
          <Token name="font-mono" value="ui-monospace, SF Mono, Menlo, monospace" />
          <Token name="display-1" value="clamp(2.75rem, 6vw, 5rem) / 1.02 / -0.03em / 700" />
          <Token name="display-2" value="clamp(2rem, 4vw, 3rem) / 1.05 / -0.025em / 700" />
          <Token name="h1" value="clamp(1.75rem, 3vw, 2.25rem) / 1.15 / -0.02em / 600" />
          <Token name="h2" value="1.5rem / 1.2 / -0.015em / 600" />
          <Token name="h3" value="1.125rem / 1.3 / -0.01em / 600" />
          <Token name="body" value="1rem / 1.5 / 400" />
          <Token name="small" value="0.875rem / 1.4 / 400" />
          <Token name="fine" value="0.75rem / 1.35 / 500" />
        </div>
        <p className="mt-3 text-sm muted">
          Ver <a className="text-accent hover:opacity-80" href="/brand/typography">Typography</a> para
          los pesos y el uso de cada nivel.
        </p>
      </Section>

      <Section title="Breakpoints">
        <div className="surface-2 px-6 py-4">
          <Token name="sm" value="640px" />
          <Token name="md" value="768px" />
          <Token name="lg" value="1024px" />
          <Token name="xl" value="1280px" />
          <Token name="2xl" value="1536px" />
        </div>
        <p className="mt-3 text-sm muted">
          Mobile-first. md introduce sidebar. lg introduce el ancho completo del shell.
          xl y 2xl ajustan max-width y gutter.
        </p>
      </Section>

      <Section title="Container">
        <div className="surface-2 px-6 py-4">
          <Token name="container-narrow" value="max-w-[680px] (prose)" />
          <Token name="container-default" value="max-w-[820px] (page)" />
          <Token name="container-wide" value="max-w-[1200px] (canvas)" />
          <Token name="container-shell" value="max-w-[1400px] (app shell)" />
          <Token name="gutter-mobile" value="20px (px-5)" />
          <Token name="gutter-tablet" value="32px (md:px-8)" />
        </div>
      </Section>

      <Section title="Grid">
        <div className="surface-2 px-6 py-4">
          <Token name="grid-cols-prose" value="1" />
          <Token name="grid-cols-cards" value="1 / sm:2 / lg:3" />
          <Token name="grid-cols-catalog" value="3 / sm:6 / lg:9" />
          <Token name="grid-bg-step" value="40px" />
          <Token name="grid-bg-alpha" value="rgba(255,255,255,0.03)" />
        </div>
      </Section>

      <Section title="Icon size">
        <div className="surface-2 px-6 py-4">
          <Token name="icon-xs" value="12px" />
          <Token name="icon-sm" value="14px" />
          <Token name="icon-md" value="16px" />
          <Token name="icon-lg" value="20px" />
          <Token name="icon-xl" value="24px" />
          <Token name="icon-2xl" value="32px" />
        </div>
        <BulletList
          items={[
            'xs/sm: dentro de inputs, badges, chips.',
            'md: dentro de botones, listas, filas.',
            'lg/xl: encabezados, cards destacadas, CTAs.',
            '2xl: hero, empty state.',
          ]}
        />
      </Section>

      <Section title="Elevation">
        <div className="surface-2 px-6 py-4">
          <Token name="elev-0" value="bg (background base)" />
          <Token name="elev-1" value="surface (cards, paneles)" />
          <Token name="elev-2" value="surface-2 (cards anidadas, hover)" />
          <Token name="elev-3" value="modal/drawer (con backdrop overlay)" />
        </div>
        <p className="mt-3 text-sm muted">
          Cuatro niveles. Cualquier superficie cae en uno. No existen niveles
          intermedios ni sombras acumulativas.
        </p>
      </Section>

      <Section title="Premium Glass">
        <p>
          Tokens exclusivos del lenguaje Premium Glass. Solo se usan en las
          superficies donde la regla 90/10 lo permite. Ver{' '}
          <a className="text-accent hover:opacity-80" href="/brand/premium-glass">Premium Glass</a>{' '}
          para los detalles de cuándo aplicar cada uno.
        </p>
        <div className="surface-2 px-6 py-4">
          <Token name="--glass-background" value="rgba(10, 10, 10, 0.72)" />
          <Token name="--glass-surface" value="rgba(20, 20, 20, 0.72)" />
          <Token name="--glass-border" value="1px solid rgba(255, 255, 255, 0.06)" />
          <Token name="--glass-opacity" value="0.72 (rango 0.70-0.80)" />
          <Token name="--glass-blur" value="backdrop-filter: blur(14px)" />
          <Token name="--glass-shadow" value="0 12px 32px -16px rgba(0, 0, 0, 0.7)" />
          <Token name="--glass-overlay" value="rgba(0, 0, 0, 0.6) backdrop" />
          <Token name="--glass-hover" value="bg → 0.78 opacity · 120ms ease-out" />
          <Token name="--glass-focus" value="outline 2px solid var(--color-accent) · offset 2px" />
          <Token name="--glass-active" value="transform scale(0.97) · 80ms ease-out" />
        </div>
        <Callout tone="rule" title="Regla">
          <p>
            Ningún valor glass se hardcodea. Cada producto importa los tokens del
            DNA y compone a partir de ellos. El 10% es la cuota máxima de uso.
          </p>
        </Callout>
      </Section>

      <Section title="Resumen canónico">
        <Table
          rows={[
            ['Token', 'Valor', 'Uso'],
            ['--color-accent', '#CCFF00', 'CTA, foco, activo, indicador.'],
            ['--radius-md', '10px', 'Botones, inputs, chips.'],
            ['--radius-lg', '14px', 'Cards, modales, drawers.'],
            ['duration-base', '200ms', 'Cambio de estado estándar.'],
            ['space-4', '16px', 'Padding interno por defecto.'],
            ['space-8', '32px', 'Separación entre cards/secciones.'],
            ['z-modal', '50', 'Capas de modal y drawer.'],
            ['breakpoint-md', '768px', 'Introduce sidebar.'],
          ]}
        />
      </Section>
    </>
  );
}
