import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout } from '../components/Prose';

export function ArchitecturePage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Product · Architecture"
        title="Arquitectura"
        lead="Capas y responsabilidades. Lo que hace cada pieza, lo que no hace, y cómo se aísla entre organizaciones."
      />

      <Section title="Capas">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          {[
            { t: 'Landing', d: 'Web pública. Presenta Deptartify, captura leads, conecta con la app. Estado: estático + Netlify.' },
            { t: 'App', d: 'Frontend autenticado. Conversaciones, dashboards, configuración, departamentos. Estado: por usuario autenticado.' },
            { t: 'Middleware', d: 'API intermedia. Autenticación, orquestación, sanitización de errores. Estado: por organización.' },
            { t: 'Supabase', d: 'Postgres + Auth + RLS. Fuente de verdad de los datos. Estado: por organización (multi-tenant).' },
            { t: 'Agentes', d: 'Workers del Director Ejecutivo y de cada departamento. Ejecutan tareas, devuelven resultados.' },
            { t: 'Orquestador', d: 'Coordina planes. Descompone intenciones, asigna pasos, sigue deadlines.' },
            { t: 'Memoria corporativa', d: 'Doce ficheros Markdown por organización. Fuente de verdad sobre la empresa.' },
            { t: 'Heartbeat', d: 'Pulso del sistema. Refresca memoria cuando hay conversación nueva del Director Ejecutivo.' },
          ].map((c) => (
            <div key={c.t} className="surface-2 px-5 py-4">
              <p className="font-medium text-fg">{c.t}</p>
              <p className="text-sm muted mt-1">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Flujo de una intención">
        <ol className="space-y-3 mt-2">
          {[
            'El usuario escribe una intención en la app.',
            'La app llama al middleware con la cookie de sesión.',
            'El middleware verifica la sesión y delega al Director Ejecutivo.',
            'El Director descompone la intención en un plan.',
            'Cada paso del plan se delega al departamento correspondiente.',
            'El departamento ejecuta y devuelve el resultado.',
            'El Director consolida la respuesta final.',
            'La app muestra la respuesta al usuario.',
          ].map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-2 text-xs muted">{i + 1}</span>
              <span className="text-fg-3">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Aislamiento multi-tenant">
        <p>
          Cada fila en Postgres lleva <code className="font-mono text-sm">organization_id</code>.
          RLS en Supabase impide lecturas cruzadas. El middleware siempre filtra por
          organización. La cookie de sesión está ligada al usuario y por extensión a su
          organización. Una organización nunca ve datos de otra.
        </p>
      </Section>

      <Section title="Lo que esta página no muestra">
        <Callout tone="warn" title="Documentamos responsabilidades, no secretos">
          <p>
            Esta página explica qué hace cada capa y cómo se aíslan los datos. No expone
            endpoints internos, claves, nombres de hosts, ni detalles explotables. Para
            profundizar, consultar al equipo de ingeniería.
          </p>
        </Callout>
      </Section>
    </>
  );
}