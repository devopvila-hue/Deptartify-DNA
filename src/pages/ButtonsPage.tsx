import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Token } from '../components/Prose';

export function ButtonsPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Buttons"
        title="Buttons"
        lead="Una sola familia. Jerarquía clara. Foco visible. Sin animaciones decorativas."
      />

      <Section title="Jerarquía">
        <div className="surface p-8 flex flex-wrap items-center gap-4">
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black hover:opacity-90 focus-ring">
            Acción principal
          </button>
          <button className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 focus-ring">
            Acción secundaria
          </button>
          <button className="inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium text-fg-3 hover:text-fg focus-ring">
            Acción terciaria
          </button>
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black opacity-50 cursor-not-allowed" disabled>
            Deshabilitado
          </button>
        </div>
      </Section>

      <Section title="Tamaños">
        <div className="surface p-8 flex flex-wrap items-center gap-4">
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-black focus-ring">sm</button>
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-black focus-ring">md</button>
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black focus-ring">lg</button>
        </div>
      </Section>

      <Section title="Tokens">
        <div className="surface-2 px-6 py-4">
          <Token name="border-radius" value="10px (--radius-md)" />
          <Token name="padding-x" value="20px (md) · 12px (sm) · 16px (lg)" />
          <Token name="padding-y" value="12px (md) · 6px (sm) · 8px (lg)" />
          <Token name="font-weight" value="600 (semibold)" />
          <Token name="primary-bg" value="#CCFF00" />
          <Token name="primary-ink" value="#000000" />
          <Token name="focus-outline" value="2px solid #CCFF00, offset 2px" />
        </div>
      </Section>

      <Section title="Accesibilidad">
        <p>
          Foco visible siempre. Contraste mínimo WCAG AA. Botones desactivados mantienen
          el texto legible (no se baja la opacidad del texto). Los botones con icono llevan
          aria-label cuando el icono es lo único visible.
        </p>
      </Section>
    </>
  );
}