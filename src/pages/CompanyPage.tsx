import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout } from '../components/Prose';

export function CompanyPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Company"
        title="Compañía"
        lead="Deptartify opera una empresa de software con foco en producto y cero distracciones. Esta página es nuestra carta de presentación institucional."
      />

      <Section title="Quiénes somos">
        <p>
          Deptartify es una empresa de producto. Construimos software operativo para
          empresas que necesitan delegar trabajo entre departamentos sin escribir
          documentos.
        </p>
      </Section>

      <Section title="Qué construimos">
        <p>
          Una plataforma con un Director Ejecutivo, departamentos especializados, agentes
          operativos y memoria corporativa. Es una sola capa de software que sostiene una
          empresa entera funcionando.
        </p>
      </Section>

      <Section title="Cómo trabajamos">
        <Callout tone="rule" title="Principios">
          <p>
            Producto antes que marketing. Producto antes que fundraising. Producto antes
            que cualquier cosa que no sea producto. Construimos lo que usamos, no lo que
            prometemos.
          </p>
        </Callout>
      </Section>

      <Section title="Contacto">
        <div className="surface p-6">
          <p className="text-sm muted">Información de contacto</p>
          <p className="mt-2 font-mono text-sm">[email] · [web] · [dirección]</p>
          <p className="text-xs muted mt-3">
            Marcado como placeholder. Reemplazar con datos reales antes de publicar producción.
          </p>
        </div>
      </Section>
    </>
  );
}