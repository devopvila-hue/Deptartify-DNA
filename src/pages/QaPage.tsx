import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, BulletList, Callout } from '../components/Prose';

const CRITS = [
  { id: 'CRIT-1', t: 'Secreto JWT predecible', s: 'JWT_SECRET se inyecta por env y nunca aparece hardcodeado en código ni tests.' },
  { id: 'CRIT-2', t: 'Chat vacío por errores SSE silenciados', s: 'El adaptador OpenClaw surfacea chunks de error tipados en lugar de descartarlos.' },
  { id: 'CRIT-3', t: 'Logout no invalidaba JWT', s: 'Denylist de sesiones revocadas en opencloud_revoked_sessions; verifySessionCookie() consulta la tabla.' },
  { id: 'CRIT-4', t: 'Escalada de privilegios en grants', s: 'assertPermission() obligatorio en POST/DELETE /license y /permissions.' },
  { id: 'CRIT-5', t: 'Loop de redirect en /login', s: '/api/v1/_session_check es público y siempre devuelve 200 con {ok:true|false}.' },
  { id: 'CRIT-7', t: 'Sin memoria cross-turn del Director', s: 'El adaptador recibe historial completo de mensajes por conversación.' },
  { id: 'CRIT-8', t: 'Heartbeat regenera desde Company vacía', s: 'hasMeaningfulCompanyContent() impide regenerar con filas sin contenido.' },
  { id: 'CRIT-9', t: 'Orquestaciones stuck running', s: 'sweepTimedOutSteps() reapa steps expirados en cada entry point.' },
  { id: 'CRIT-10', t: 'Parser YAML no aceptaba flow style', s: 'parseFlowSequence/parseFlowMapping + parseScalar reutilizable.' },
  { id: 'CRIT-11', t: 'Errores de DB filtraban schema', s: 'Error handler sanitiza DB_ERROR: loggea completo, devuelve "Database error".' },
  { id: 'CRIT-13', t: 'Textos visibles hardcodeados en frontend', s: 'Migración completa de las páginas de client-portal al sistema i18n.' },
  { id: 'CRIT-14', t: 'N+1 en carga de departamentos', s: 'listForOrg() carga license/installation/agent/health en 4 queries batch; constante en N.' },
];

export function QaPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Product · QA"
        title="QA & estabilidad"
        lead="Lecciones aprendidas del proceso de estabilización. Cada CRIT cerrado dejó una huella en el sistema."
      />

      <Section title="Resumen">
        <p>
          El proceso de QA del backend se ejecutó en 12 ciclos cerrados con tests,
          typecheck y build obligatorio. Esta página documenta cada uno como aprendizaje
          editorial — no como changelog de commits.
        </p>
      </Section>

      <Section title="Lecciones">
        <div className="space-y-3 mt-2">
          {CRITS.map((c) => (
            <div key={c.id} className="surface-2 px-5 py-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs muted">{c.id}</span>
                <p className="font-medium text-fg">{c.t}</p>
              </div>
              <p className="text-sm muted mt-2">{c.s}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Disciplina de cierre">
        <BulletList
          items={[
            'Cada CRIT exige: test rojo previo, test verde, typecheck OK, build OK, diff --check OK.',
            'Un único commit por CRIT con mensaje técnico en español.',
            'Sin refactors colaterales. Sin tocar configuración global.',
            'Validación de no-regresión en cada cierre.',
          ]}
        />
      </Section>

      <Section title="Lo que NO entra aquí">
        <Callout tone="warn" title="Fuera de scope">
          <p>
            Esta página no es un changelog de commits, no expone endpoints internos, no
            incluye secretos operativos. Para profundizar, consultar al equipo de
            ingeniería.
          </p>
        </Callout>
      </Section>
    </>
  );
}