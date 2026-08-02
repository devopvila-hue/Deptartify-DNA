import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section } from '../components/Prose';

const ENTRIES = [
  {
    d: '2026-08-02',
    t: 'Deptartify DNA v0.1 — manual oficial',
    s: 'Identidad visual cerrada, sistema de marca, design system, voz, producto y arquitectura. Despliegue en Netlify.',
  },
  {
    d: '2026-08-02',
    t: 'CRIT-13 cerrado (i18n)',
    s: 'Migración completa de las páginas de client-portal al sistema i18n custom.',
  },
  {
    d: '2026-08-02',
    t: 'CRIT-9 cerrado (orquestaciones)',
    s: 'sweepTimedOutSteps() reapa steps expirados en cada entry point del orchestrator.',
  },
  {
    d: '2026-08-02',
    t: 'CRIT-11 cerrado (errores DB)',
    s: 'Sanitización centralizada en el error handler: loggea completo, devuelve mensaje genérico.',
  },
  {
    d: '2026-08-02',
    t: 'CRIT-8 cerrado (heartbeat)',
    s: 'hasMeaningfulCompanyContent() impide regenerar memoria con Company vacía.',
  },
];

export function ChangelogPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Company · Changelog"
        title="Changelog"
        lead="Cambios visibles del ecosistema. Lo que está cerrado, lo que está abierto, lo que viene."
      />

      <Section title="2026">
        <ol className="space-y-6 mt-2">
          {ENTRIES.map((e) => (
            <li key={e.d + e.t} className="surface px-6 py-5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs muted">{e.d}</span>
                <p className="font-medium text-fg">{e.t}</p>
              </div>
              <p className="text-sm muted mt-2">{e.s}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}