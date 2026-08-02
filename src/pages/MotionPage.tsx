import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Token, Callout } from '../components/Prose';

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

      <Section title="Cuándo animar">
        <p>
          Cambio de estado (hover, focus, abierto/cerrado). Aparición de un panel importante.
          Una entrada discreta al cargar una página. Nada más. No se anima para "dar vida"
          o "llamar la atención".
        </p>
      </Section>

      <Section title="Cuándo no animar">
        <Callout tone="warn" title="No animar">
          <p>
            Texto cambiando de tamaño, tarjetas que aparecen una a una en cascada infinita,
            glows que pulsan, partículas decorativas, parallax, transiciones entre páginas.
          </p>
        </Callout>
      </Section>

      <Section title="Reduced motion">
        <p>
          Cuando <code className="font-mono text-sm">prefers-reduced-motion: reduce</code>{' '}
          está activo, todas las animaciones se reducen a 0.01ms. El sistema respeta la
          preferencia del usuario sin comprobar manualmente cada componente.
        </p>
      </Section>
    </>
  );
}