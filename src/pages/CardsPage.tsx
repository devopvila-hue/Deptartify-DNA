import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Token } from '../components/Prose';

export function CardsPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Cards"
        title="Cards"
        lead="La card es una superficie, no un cuadro. Mismos bordes, mismo padding, misma jerarquía interna."
      />

      <Section title="Card base">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
          <div className="surface p-6">
            <p className="eyebrow">Marketing</p>
            <p className="mt-3 font-medium text-fg">Captación de autónomos</p>
            <p className="mt-2 text-sm muted">Coordinación cross-departamento con tres especialistas activos.</p>
          </div>
          <div className="surface p-6">
            <p className="eyebrow">Ventas</p>
            <p className="mt-3 font-medium text-fg">Pipeline Q3</p>
            <p className="mt-2 text-sm muted">Embudo activo, 24 oportunidades en seguimiento.</p>
          </div>
          <div className="surface p-6">
            <p className="eyebrow">Operaciones</p>
            <p className="mt-3 font-medium text-fg">Onboarding</p>
            <p className="mt-2 text-sm muted">Cuatro sesiones de configuración en curso.</p>
          </div>
        </div>
      </Section>

      <Section title="Card interactiva">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
          <a href="#" className="surface p-6 group transition hover:border-line focus-ring">
            <p className="eyebrow">Acceso</p>
            <p className="mt-3 font-medium text-fg group-hover:text-accent transition">Ver brand system →</p>
            <p className="mt-2 text-sm muted">Logo, color, tipografía, voz. La identidad cerrada.</p>
          </a>
          <a href="#" className="surface p-6 group transition hover:border-line focus-ring">
            <p className="eyebrow">Acceso</p>
            <p className="mt-3 font-medium text-fg group-hover:text-accent transition">Ver design system →</p>
            <p className="mt-2 text-sm muted">Componentes, tokens, estados. Una sola fuente de verdad.</p>
          </a>
        </div>
      </Section>

      <Section title="Tokens">
        <div className="surface-2 px-6 py-4">
          <Token name="card-bg" value="--color-surface" />
          <Token name="card-border" value="--color-line-2" />
          <Token name="card-radius" value="--radius-lg" />
          <Token name="card-padding" value="24px" />
          <Token name="card-shadow" value="--shadow-card" />
        </div>
      </Section>
    </>
  );
}