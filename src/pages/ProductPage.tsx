import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout } from '../components/Prose';

export function ProductPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Product"
        title="Producto"
        lead="Deptartify es una plataforma operativa para empresas. La sala ejecutiva delega a departamentos, los departamentos entregan resultados, los resultados llegan al usuario."
      />

      <Section title="Qué hace">
        <p>
          Deptartify opera una empresa. El usuario habla con un Director Ejecutivo. El
          Director descompone cada intención en un plan. Cada paso del plan se delega a un
          departamento. Los departamentos ejecutan, devuelven resultados, y consolidan.
        </p>
        <p>
          Mientras esto ocurre, el usuario solo ve la conversación. No ve la coordinación
          interna. No ve las dependencias. No ve la cola del bus. Solo ve resultados.
        </p>
      </Section>

      <Section title="Departamentos disponibles">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-2">
          {[
            { k: 'marketing', t: 'Marketing', d: 'Captación, contenido, marca.' },
            { k: 'sales', t: 'Ventas', d: 'Pipeline, propuestas, seguimiento.' },
            { k: 'operations', t: 'Operaciones', d: 'Onboarding, configuración, soporte.' },
            { k: 'finance', t: 'Finanzas', d: 'Presupuestos, facturación, métricas.' },
            { k: 'people', t: 'Personas', d: 'Roles, permisos, equipos.' },
            { k: 'product', t: 'Producto', d: 'Hoja de ruta, priorización, specs.' },
          ].map((d) => (
            <div key={d.k} className="surface-2 px-5 py-4">
              <p className="font-medium text-fg">{d.t}</p>
              <p className="text-sm muted mt-1">{d.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Qué no hace">
        <Callout tone="warn" title="Fuera de scope">
          <p>
            Deptartify no sustituye al equipo humano. No decide sin supervisión sobre
            contrataciones, despidos, o movimientos legales. No opera vehículos ni
            dispensa fondos. No envía correos sin que el usuario lo apruebe.
          </p>
        </Callout>
      </Section>
    </>
  );
}