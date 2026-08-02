import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout } from '../components/Prose';

const ICONS = [
  'home', 'brand', 'colors', 'typography', 'image', 'motion',
  'check', 'arrow', 'lock', 'eye', 'edit', 'globe',
  'user', 'team', 'shield', 'sparkle', 'folder', 'chart',
];

export function IconographyPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Brand · Iconography"
        title="Iconografía"
        lead="Una única familia visual. Mismo grosor, mismo remate, mismo tamaño de caja. Sin mezclar estilos."
      />

      <Section title="Catálogo">
        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-3 mt-2">
          {ICONS.map((name) => (
            <div key={name} className="surface-2 px-3 py-5 flex flex-col items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line-2 text-fg-2"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
                </svg>
              </span>
              <p className="text-[11px] muted">{name}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Reglas">
        <p>
          Tamaño de caja: 24×24 px en UI estándar. Grosor: 1.6 px constante. Remate:{' '}
          <code className="font-mono text-sm">round</code>. Color: hereda el color del texto
          padre. No filled + outline en la misma superficie.
        </p>
      </Section>

      <Section title="Prohibido">
        <Callout tone="warn" title="No entran">
          <p>
            Filled + outline + rounded + duotone + 3D en la misma composición. Emojis decorativos
            junto a iconos. Iconos de terceros sin adaptar al grosor y remate de la familia.
          </p>
        </Callout>
      </Section>
    </>
  );
}