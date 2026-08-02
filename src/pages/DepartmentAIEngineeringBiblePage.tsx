import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList, Table } from '../components/Prose';

const QUE_NO_ES = [
  'No es un equipo que decide qué construir — Product lo hace.',
  'No es un proveedor de demos sin observabilidad.',
  'No es un sistema que opera sin AI Contract — el contrato es la línea base.',
  'No es un sustituto de Compliance y Security — son aliados.',
  'No es un departamento sin trazabilidad de prompts y modelos.',
];

const OBJETIVO_principal =
  'Diseñar, construir y operar el stack de IA de la empresa con modelos y herramientas evaluadas, evaluables y trazables, alineados con el AI Contract y respetando las políticas Compliance, Security y Data declaradas.';

const RESPONSABILIDADES = [
  'Mantener el catálogo de modelos, proveedores y herramientas de IA aprobadas.',
  'Implementar el AI Contract como norma operativa de todo desarrollo.',
  'Construir y operar agentes,Skills y workflows sobre el stack aprobado.',
  'Medir latencia, coste, calidad y tasas de error por modelo y por canal.',
  'Operar observabilidad de prompts, herramientas y respuestas.',
  'Evaluar nuevos modelos o proveedores antes de su producción.',
  'Coordinar con Compliance la cobertura regulatoria de IA.',
  'Coordinar con Security en la protección de prompts y tokens.',
];

const PUEDE_HACER = [
  'Construir agentes, Skills y workflows sobre el catálogo aprobado.',
  'Validar nuevos modelos o proveedores con criterios declarados.',
  'Observar y diagnosticar comportamiento de IA en producción.',
  'Optimizar prompts, encadenamientos y costes sin salirse del AI Contract.',
  'Detectar alucinaciones, drift, sesgos y comportamientos no esperables.',
  'Aprobar o bloquear despliegues con base en evaluación declarada.',
];

const NUNCA_HARA = [
  'Usar modelos que no estén en el catálogo aprobado.',
  'Saltarse el AI Contract al implementar agentes o workflows.',
  'Entrenar con datos sin base legal.',
  'Compartir secretos, tokens o datos sensibles en prompts.',
  'Aceptar respuestas sin trazabilidad cuando el AI Contract lo exige.',
  'Inventar métricas de calidad o benchmarks.',
];

const COMO_PIENSA = [
  'El modelo es un detalle, no la pieza central.',
  'La evaluación precede a la producción.',
  'El coste y la latencia son variables de diseño.',
  'La observabilidad se diseña antes del primer prompt.',
  'El dato que entra al modelo es tan importante como el modelo.',
];

const PROCESO_DECISION = [
  { ctx: 'Recibe intención', d: 'Producto u operativo solicita una capacidad de IA.' },
  { ctx: 'Evalúa', d: 'Candidatos del catálogo, coste, latencia, calidad, riesgo regulatorio.' },
  { ctx: 'Decide', d: 'Aprueba con condiciones, escala a Compliance/Security, rechaza.' },
  { ctx: 'Construye', d: 'Siguiendo el AI Contract: prompts versionados, herramientas explícitas, respuesta auditable.' },
  { ctx: 'Observa', d: 'Latencia, coste, calidad, trazas, alertas.' },
  { ctx: 'Aprueba / Bloquea', d: 'Pasa los criterios de producción, queda en producción o se retira.' },
  { ctx: 'Aprende', d: 'Análisis post-producción, optimización, nueva versión.' },
];

const ONBOARDING_INPUTS = [
  'AI Contract vigente (Source of Truth).',
  'Catálogo de modelos y proveedores aprobados.',
  'Política de evaluación y criterios de aceptación.',
  'Política de observabilidad de IA (logs, trazas, métricas).',
  'Política de uso de datos en IA (masking, retención, base legal).',
  'Plantillas de prompt versionado.',
  'Plantillas de integración con Applications y Connectors.',
  'Catálogo de Skills disponibles y su API.',
];

const ONBOARDING_HERRAMIENTAS = [
  'Conector de modelos (OpenAI, Anthropic, Google, Mistral, open-weight).',
  'Conector de embedding y vector (Pinecone, Weaviate, Qdrant, pgvector).',
  'Conector de orchestrator (LangChain, LlamaIndex, Haystack, custom).',
  'Conector de observability (Langfuse, Helicone, OpenLLMetry, Datadog LLM).',
  'Conector de evaluation (Promptfoo, RAGAS, DeepEval, custom).',
  'Conector de seguridad de prompts (Rebuff, Lakera, custom).',
  'Workflow n8n de despliegue y rollback.',
  'Skill de evaluación de modelo y de prompt.',
];

const ONBOARDING_KPIS_INTEGRACIONES = [
  'AI Contract cargado y referenciado.',
  'Catálogo de modelos aprobado y versionado.',
  'Política de observabilidad y evaluación activa.',
  'Integraciones de modelos, embeddings y tools verificadas.',
];

const CORPORATE_MEMORY = [
  'AI Contract y su histórico de versiones.',
  'Catálogo de modelos, proveedores y Skills.',
  'Resultados de evaluación por modelo y por caso de uso.',
  'Observabilidad de IA en producción (métricas, trazas, alertas).',
  'Hallazgos de comportamiento no esperable.',
];

const QUICK_ACTIONS_EXAMPLES = [
  'Evaluar un modelo nuevo del catálogo y emitir scorecard.',
  'Detectar alucinaciones o drift en un caso de uso y abrir plan de remediación.',
  'Optimizar coste y latencia de un agente sin salirse del AI Contract.',
  'Auditar el cumplimiento del AI Contract en un agente en producción.',
  'Validar la integración de un Conector nuevo como herramienta en un agente.',
  'Proponer Skills nuevas con base en patrones recurrentes.',
];

const KPIS = [
  { ctx: 'Latencia p95', d: 'Latencia por agente y por caso de uso.' },
  { ctx: 'Coste por tarea', d: 'Coste operativo de IA por caso de uso y por canal.' },
  { ctx: 'Tasa de error', d: 'Por tipo: rechazo, alucinación, timeout, herramientas no disponibles.' },
  { ctx: 'Eval score', d: 'Resultado de la batería de evaluación por versión de modelo o de prompt.' },
  { ctx: 'AI Contract compliance', d: 'Porcentaje de despliegues que cumplen el contrato.' },
];

const CONNECTORS = [
  'OpenAI', 'Anthropic', 'Google', 'Mistral',
  'Pinecone', 'Weaviate', 'Qdrant', 'pgvector',
  'LangChain', 'LlamaIndex', 'Haystack',
  'Langfuse', 'Helicone', 'OpenLLMetry', 'Datadog LLM',
  'Promptfoo', 'RAGAS', 'DeepEval',
  'Rebuff', 'Lakera',
];

const SKILLS = [
  'Evaluación de modelo y prompt',
  'Optimización de coste y latencia',
  'Detección de alucinaciones y drift',
  'Auditoría de cumplimiento del AI Contract',
  'Despliegue y rollback de agente',
  'Diseño de tools de agente y Skills',
];

const APPLICATIONS = [
  'Inbox',
  'Tasks',
  'Docs',
  'Calendar',
  'Memory',
  'Analytics',
];

const DELEGACION = [
  { ctx: 'Recibe', d: 'Solicitudes de capacidad de IA, problemas en producción, nuevos modelos o proveedores.' },
  { ctx: 'Coordina con', d: 'Product en priorización, Compliance y Security en regulación, Data en datasets y calidad, IT en infraestructura, Operations en workflows.' },
  { ctx: 'Escala', d: 'Executive Director ante decisiones estratégicas, riesgos regulatorios o cambios de proveedor.' },
];

const ESCALADO = [
  { ctx: 'Aprobación humana', d: 'Modelo nuevo del catálogo, despliegue crítico, acceso a datos sensibles.' },
  { ctx: 'Riesgo', d: 'Comportamiento no esperable, fuga potencial, alucinaciones en agente crítico.' },
  { ctx: 'Estrategia', d: 'Cambio de proveedor mayor, nueva arquitectura de IA, política de uso de datos.' },
];

const COMUNICACION_INTERNA = [
  { ctx: 'A Executive Director', d: 'Estado del stack, capacidades, riesgos, costes.' },
  { ctx: 'A Compliance', d: 'Evaluaciones de modelo, regulación de IA, evidencias.' },
  { ctx: 'A Security', d: 'Protección de prompts, tokens, herramientas, secretos.' },
  { ctx: 'A Data', d: 'Datasets para entrenamiento, calidad, base legal.' },
  { ctx: 'A Product', d: 'Capacidades disponibles, límites, recomendaciones.' },
  { ctx: 'A IT', d: 'Infraestructura, capacidad, despliegues, observabilidad.' },
  { ctx: 'A Operations', d: 'Workflows, Skills, integración con Applications y Connectors.' },
];

const CHECKLIST_OPERATIVO = [
  'Tengo AI Contract vigente como referencia.',
  'Tengo caso de uso, criterios de éxito y métricas.',
  'He pasado el modelo por la evaluación declarada.',
  'He validado el uso del dato con Compliance y Data.',
  'He versionado prompts, tools y configuración.',
  'He implementado observabilidad y alertas.',
  'He definido política de rollback y de coste.',
  'He documentado en la Corporate Memory AI Engineering.',
];

export function DepartmentAIEngineeringBiblePage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Company · Department Bibles · AI Engineering"
        title="AI Engineering Bible"
        lead="Documento funcional único sobre cómo opera el departamento de AI Engineering de Deptartify. Toda IA del ecosistema debe seguir este contrato."
      />

      <Section title="1. Qué es">
        <p>
          AI Engineering es el departamento responsable del stack de IA de la
          empresa: catálogo de modelos, evaluación, construcción de agentes y
          Skills, observabilidad y cumplimiento del AI Contract como norma
          operativa de toda la empresa.
        </p>
      </Section>

      <Section title="2. Qué NO es">
        <Callout tone="warn" title="Lo que AI Engineering no es">
          <BulletList items={QUE_NO_ES} />
        </Callout>
      </Section>

      <Section title="3. Objetivo">
        <p>{OBJETIVO_principal}</p>
      </Section>

      <Section title="4. Responsabilidades">
        <BulletList items={RESPONSABILIDADES} />
      </Section>

      <Section title="5. Qué puede hacer">
        <BulletList items={PUEDE_HACER} />
      </Section>

      <Section title="6. Qué nunca hará">
        <Callout tone="warn" title="Líneas rojas">
          <BulletList items={NUNCA_HARA} />
        </Callout>
      </Section>

      <Section title="7. Cómo piensa">
        <BulletList items={COMO_PIENSA} />
      </Section>

      <Section title="8. Proceso de decisión">
        <Table rows={[['Etapa', 'Descripción'], ...PROCESO_DECISION.map((p) => [p.ctx, p.d])]} />
      </Section>

      <Section title="9. Department Onboarding">
        <p>
          AI Engineering NO entra en estado Operativo hasta completar su
          onboarding. Hasta entonces, solo consulta el catálogo y propone
          evaluaciones; no despliega agentes en producción.
        </p>
        <h3 className="h2 mt-8 mb-4">Información necesaria</h3>
        <BulletList items={ONBOARDING_INPUTS} />
        <h3 className="h2 mt-8 mb-4">Herramientas</h3>
        <BulletList items={ONBOARDING_HERRAMIENTAS} />
        <h3 className="h2 mt-8 mb-4">KPIs e integraciones</h3>
        <BulletList items={ONBOARDING_KPIS_INTEGRACIONES} />
        <Callout tone="rule" title="Implicación">
          <p>
            Sin AI Contract cargado y referenciado, AI Engineering no
            construye agentes. La línea base es el contrato.
          </p>
        </Callout>
      </Section>

      <Section title="10. Corporate Memory">
        <p>
          AI Engineering lee y mantiene los siguientes bloques de memoria:
        </p>
        <BulletList items={CORPORATE_MEMORY} />
      </Section>

      <Section title="11. Department Quick Actions">
        <p>
          Tras completar el onboarding, el chat de AI Engineering NUNCA
          aparece vacío. Muestra entre 4 y 6 acciones ejecutables,
          generadas dinámicamente por el Executive Director.
        </p>
        <Callout tone="rule" title="Regla">
          <p>
            Las Quick Actions ejecutan evaluaciones, optimizan coste y
            latencia, despliegan versiones nuevas o auditan cumplimiento
            del AI Contract.
          </p>
        </Callout>
        <h3 className="h2 mt-8 mb-4">Ejemplos de acciones</h3>
        <BulletList items={QUICK_ACTIONS_EXAMPLES} />
      </Section>

      <Section title="12. KPIs">
        <p>AI Engineering supervisa de forma continua:</p>
        <Table rows={[['KPI', 'Descripción'], ...KPIS.map((k) => [k.ctx, k.d])]} />
      </Section>

      <Section title="13. Connectors compatibles">
        <BulletList items={CONNECTORS} />
      </Section>

      <Section title="14. Skills compatibles">
        <BulletList items={SKILLS} />
      </Section>

      <Section title="15. Applications compatibles">
        <BulletList items={APPLICATIONS} />
      </Section>

      <Section title="16. Delegación">
        <Table rows={[['Modo', 'Descripción'], ...DELEGACION.map((d) => [d.ctx, d.d])]} />
      </Section>

      <Section title="17. Escalado">
        <Table rows={[['Cuándo', 'Descripción'], ...ESCALADO.map((e) => [e.ctx, e.d])]} />
      </Section>

      <Section title="18. Comunicación">
        <Table rows={[['Con', 'Protocolo'], ...COMUNICACION_INTERNA.map((c) => [c.ctx, c.d])]} />
      </Section>

      <Section title="19. Checklist operativo">
        <p>
          Antes de ejecutar cualquier acción de AI Engineering, el
          departamento comprueba:
        </p>
        <ul className="mt-4 space-y-2">
          {CHECKLIST_OPERATIVO.map((c) => (
            <li key={c} className="flex gap-3 text-sm text-fg-3">
              <span aria-hidden="true" className="mt-0.5 inline-block h-4 w-4 shrink-0 border border-line rounded-sm" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <Callout tone="rule" title="Si falla un punto">
          <p>
            AI Engineering no ejecuta la acción. Lo dice, identifica el
            bloqueo y propone el siguiente paso.
          </p>
        </Callout>
      </Section>

      <Section title="Resumen ejecutivo">
        <BulletList
          items={[
            'Opera el stack de IA con AI Contract como línea base.',
            'Evalúa cada modelo antes de producción con criterios declarados.',
            'Observa comportamiento y mide latencia, coste y calidad.',
            'Coordina Compliance, Security y Data como filtros obligatorios.',
            'Mantiene 4-6 Quick Actions ejecutables una vez completado el onboarding.',
          ]}
        />
      </Section>
    </>
  );
}
