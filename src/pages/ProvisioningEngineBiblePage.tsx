import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList, Table } from '../components/Prose';

const QUE_NO_ES = [
  'No es un instalador de paquetes genérico.',
  'No es una herramienta de CI/CD tradicional.',
  'No es un servidor de aplicaciones convencional.',
  'No es un sistema que decide qué instalar sin aprobación humana.',
  'No es un proceso desatendido sin auditoría.',
  'No es un sustituto del Marketplace: el Marketplace vende, el Provisioning Engine instala.',
  'No es un sustituto de Compliance, Security ni Legal.',
  'No es un sistema que opera contra datos productivos sin Change Management.',
];

const FILOSOFIA = [
  'Una orden es un compromiso, no una sugerencia.',
  'Toda operación deja huella auditable.',
  'Toda transición de estado pasa por el motor.',
  'El motor es idempotente: una misma orden ejecutada dos veces produce el mismo estado final.',
  'El motor nunca decide por sí solo sobre licenciamiento, dependencias o cambios estructurales: solicita aprobación.',
  'El motor no se sale del AI Contract, del Premium Glass ni de las Department Bibles.',
  'Cloud-agnostic: la promesa del motor no depende del proveedor de infraestructura.',
];

const FLUJO = [
  { ctx: 'Cliente', d: 'Empresa o partner que contrata departamentos desde el Marketplace.' },
  { ctx: 'Marketplace', d: 'Punto de entrada. Recibe la orden, valida el derecho, la traduce en plan.' },
  { ctx: 'Provisioning Engine', d: 'Ejecuta el plan. Materializa departamentos, recursos y configuración.' },
  { ctx: 'Golden Image', d: 'Imagen base versionada de cada departamento, garante de paridad entre cuentas.' },
  { ctx: 'Empresa operativa', d: 'Estado final: empresa con sus departamentos, empleados, memoria y Quick Actions listas.' },
];

const LIFECYCLE = [
  { ctx: 'Requested', d: 'Orden recibida del Marketplace con departamento y licencia. Sin recursos asignados todavía.' },
  { ctx: 'Validating', d: 'Verificación del derecho, dependencias, aprobaciones regulatorias y Compliance.' },
  { ctx: 'Planning', d: 'Generación del plan: recursos a reservar, tareas a ejecutar, rollback previsto.' },
  { ctx: 'Provisioning', d: 'Despliegue de Manager, Employees, Corporate Memory, Conectores, Skills y Applications requeridos.' },
  { ctx: 'Configuring', d: 'Aplicación de parámetros de la organización: idioma, branding, calendario, identidades, dominio.' },
  { ctx: 'Verifying', d: 'Health checks de DB, runtime, conectores y SSL; validación de integridad de la memoria corporativa.' },
  { ctx: 'Ready', d: 'Departamento listo, esperando activación por parte del usuario.' },
  { ctx: 'Operational', d: 'Departamento activo. Manager coordina Employees, responde al Executive Director, genera Quick Actions.' },
  { ctx: 'Updating', d: 'Parche o upgrade en curso. Bloquea cambios al estado operacional durante la operación y verifica al terminar.' },
  { ctx: 'Suspended', d: 'Licencia vencida o pausa administrativa. Datos y configuración preservados. Reversible.' },
  { ctx: 'Destroyed', d: 'Eliminación explícita solicitada por la empresa. Historial archivado durante la ventana legal.' },
];

const ORGANIZACION = [
  {
    ctx: 'Tenant',
    d: 'Aislamiento lógico en el motor. Ningún recurso se comparte entre tenants. Cada tenant opera en su propio namespace.',
  },
  {
    ctx: 'Empresa',
    d: 'Identidad legal y fiscal de la organización cliente. Se replica en metadatos del tenant.',
  },
  {
    ctx: 'Owner',
    d: 'Persona física o jurídica responsable de la cuenta. Único autorizado a emitir órdenes sensibles (licencias, escala, Destroyed).',
  },
  {
    ctx: 'IDs',
    d: 'Cada recurso lleva tres IDs: ID estable (inmutable), ID de tenant (scope) y ID de correlación de orden (trazabilidad).',
  },
  {
    ctx: 'Auditoría',
    d: 'Toda orden, transición, approve/reject y rollback deja evidencia firmada con timestamp, actor y motivo.',
  },
];

const DOMINIOS = [
  { ctx: 'cliente.deptartify.com', d: 'Acceso del cliente al portal y al Marketplace cuando opera bajo dominio de Deptartify.' },
  { ctx: 'empresa.deptartify.com', d: 'Identificador único por empresa dentro del namespace de Deptartify.' },
  { ctx: 'portal.empresa.com', d: 'Portal gestionado por la propia empresa, bajo su marca. Configurable vía DNS.' },
  { ctx: 'ia.empresa.com', d: 'Endpoint donde los agentes y aplicaciones conversacionales escuchan al usuario final.' },
  { ctx: 'agents.empresa.com', d: 'Endpoint interno donde viven los agentes y workflows del Executive Director.' },
  { ctx: 'SSL', d: 'Certificados por dominio, automatizados vía proveedor autorizado (Let\u2019s Encrypt, custom CA). Renovación automática.' },
  { ctx: 'DNS', d: 'Delegación o configuración automatizada según proveedor autorizado. Registros A, CNAME, TXT y SPF declarados.' },
];

const GOLDEN_IMAGE = [
  { ctx: 'Selección', d: 'El motor elige la Golden Image correcta por versión de departamento y nivel de licencia. La resolución es determinista.' },
  { ctx: 'Versionado', d: 'Una imagen por versión de Bible. Cambiar la Bible crea una imagen nueva; no se modifica en caliente.' },
  { ctx: 'Rollback', d: 'Una versión anterior sigue disponible y reproducible. El motor puede volver a ella sin perder la memoria corporativa ya escrita.' },
];

const BASE_DE_DATOS = [
  'Aislamiento por tenant en PostgreSQL con RLS estricto.',
  'Esquema versionado por migración. Cada cambio de schema requiere aprobación y queda registrado.',
  'Backups automáticos cifrados con ventana declarada por Compliance.',
  'PITR (point-in-time recovery) disponible según SLA.',
  'Replicación geográficamente distribuida según el tier.',
  'Cifrado en tránsito y en reposo.',
  'Acceso a datos productivos solo bajo Change Management y con justificación.',
];

const STORAGE = [
  'Object storage cifrado para archivos, documentos, datasets y adjuntos.',
  'Versionado de objetos con inmutabilidad declarada.',
  'Bucket por tenant aislado lógicamente.',
  'Políticas de retención y borrado coherentes con Compliance.',
  'Cifrado en tránsito y en reposo, llaves rotadas con periodicidad declarada.',
  'Metadata adicional (origen, origen del manager, timestamp) persistida para auditoría.',
];

const RUNTIME = [
  'Contenedores orquestados sobre el proveedor elegido por el motor (Compose, Kubernetes, VM, bare metal según tamaño).',
  'Capacidad de auto-recuperación ante caída de un nodo.',
  'Actualizaciones inmutables: cada release se publica como nueva imagen y se sustituye sin estado persistente.',
  'Observabilidad completa: logs, métricas, trazas, eventos de auditoría.',
  'Aislamiento por red interna con capa de conectores declarada.',
  'Hot reload solo donde la Golden Image lo declara explícitamente.',
];

const EXECUTIVE_DIRECTOR = [
  'Recibe instalación: Manager disponible y empleados coordinados, listo para operar.',
  'Solicita upgrades: detecta necesidad de nueva capacidad y pide al Marketplace la promoción.',
  'Recomienda aplicaciones: una tarea recurrente sin aplicación dedicada la traduce en propuesta de Marketplace.',
  'NUNCA ejecuta provisioning directamente: cada cambio se canaliza vía Marketplace y Provisioning Engine.',
  'Lee y actualiza Corporate Memory en cada cambio de estado relevante.',
];

const DEPARTMENT_INSTALLATION = [
  { ctx: 'Manager', d: 'Una unidad por departamento. Mantiene la coherencia respecto a la Bible.' },
  { ctx: 'Employees', d: 'Sub-agentes especializados que el Manager coordina. Varían según licencia.' },
  { ctx: 'Corporate Memory', d: 'Namespace propio del departamento en la memoria corporativa de la empresa.' },
  { ctx: 'Quick Actions', d: 'Generadas dinámicamente al activar el departamento. Sin chat vacío.' },
  { ctx: 'KPIs', d: 'Derivados de la Bible del departamento, con umbral configurable y propietario explícito.' },
  { ctx: 'Licencias', d: 'Activación, pausa, renovación y cambio de nivel siguen el contrato del Marketplace Bible.' },
];

const APPLICATIONS = [
  'Twenty CRM',
  'ERPNext',
  'Plane',
  'OpenProject',
  'Documenso',
  'n8n',
  'Coolify',
  'Mautic',
  'Plausible',
];

const CONNECTORS = [
  'Conectores declarativos: el Marketplace los entrega pre-aprobados por Compliance.',
  'Aislamiento multi-tenant: credenciales por organización, jamás compartidas.',
  'Validación previa y rotación periódica de tokens.',
  'Observados como cualquier componente crítico.',
  'Reapertura de credenciales auditada y registrada.',
];

const AI_PROVIDERS = [
  'Proveedor agnóstico: la empresa elige su proveedor por departamentos.',
  'API Keys del cliente: nunca se generan llaves centralizadas.',
  'Cifrado en reposo y en tránsito.',
  'Validación previa: latencia, coste, capacidad, regulación aplicable.',
  'Fallback declarado por el cliente: el motor respeta la cascada.',
  'Registro de auditoría en cada llamada a un proveedor.',
];

const MCP = [
  { ctx: 'Registro', d: 'Cada servidor MCP se registra con su versión, ámbito, contrato de herramientas y propietario.' },
  { ctx: 'Validación', d: 'Antes de admitir un MCP, el motor verifica compatibilidad con AI Contract y con el provision del departamento.' },
  { ctx: 'Versionado', d: 'Cambios incompatibles lanzan MAJOR. Cambios compatibles lanzan MINOR o PATCH. La Golden Image sigue la misma cadencia.' },
];

const CORPORATE_MEMORY = [
  {
    ctx: 'Empresa',
    d: 'Memoria raíz de la organización. Contiene identidad, claims, audit, prohibidos, objetivos anuales, calendarios y reglas globales.',
  },
  {
    ctx: 'Executive',
    d: 'Memoria del Executive Director. Estado de departamentos, escalados, decisiones, planes multi-departamento y memoria de coordinación.',
  },
  {
    ctx: 'Departments',
    d: 'Una memoria por departamento, versionada y trazable. Cada lectura y escritura queda con timestamp y origen.',
  },
  {
    ctx: 'Managers',
    d: 'Memoria específica del Manager, con identidad, alcance, empleados coordinados y reglas operativas internas.',
  },
  {
    ctx: 'Employees',
    d: 'Memoria privada o compartida del empleado. Datos sensibles separados conforme a Compliance.',
  },
];

const QUICK_ACTIONS = [
  'Tras Completed Onboarding, el chat del departamento NUNCA aparece vacío.',
  'El Provisioning Engine garantiza que el Manager entregue Quick Actions visibles el primer día.',
  'Las acciones dependen de onboarding, KPIs, Corporate Memory, documentos, calendario, objetivos, tareas y estado.',
  'Cada acción es ejecutable, no un prompt.',
  'El motor no interviene en su generación: esa responsabilidad es del Manager y del Executive Director.',
];

const HEALTH_CHECKS = [
  { ctx: 'DB', d: 'Conectividad, latencia de p95, replicación, integridad RLS.' },
  { ctx: 'Runtime', d: 'Capacidad de cómputo, jobs en cola, latencia del orquestador.' },
  { ctx: 'Managers', d: 'Heartbeat del Manager y respuesta dentro de SLA.' },
  { ctx: 'Departments', d: 'Empleados respondiendo, memoria legible y escribible.' },
  { ctx: 'Applications', d: 'Aplicaciones conectadas, endpoints 2xx, versiones declaradas.' },
  { ctx: 'Connectors', d: 'Credenciales válidas, latencia aceptable, sin drift de permisos.' },
  { ctx: 'AI', d: 'Latencia de modelo, coste por tarea, tasa de error por canal.' },
  { ctx: 'SSL', d: 'Validez del certificado, ventana de renovación, cadena completa.' },
  { ctx: 'DNS', d: 'Resolución correcta de los dominios declarados, TTL coherente.' },
  { ctx: 'Storage', d: 'Capacidad disponible, replicación, cifrado activo.' },
];

const LICENCIAS = [
  {
    ctx: 'Activación',
    d: 'Confirmación del derecho, despliegue vía Marketplace,Provisioning Engine, y paso a Operational con telemetry activo.',
  },
  {
    ctx: 'Suspensión',
    d: 'Pausa administrativa o license expired. Mantiene Configuración, memoria, workflows y empleados en estado inactivo.',
  },
  {
    ctx: 'Reactivación',
    d: 'Reversible: el motor vuelve a Operational sin pérdida de contexto si el derecho se restablece.',
  },
];

const ACTUALIZACIONES = [
  'Menores y patches se aplican sin downtime cuando la Bible lo declara.',
  'MAJOR requieren ventana de mantenimiento y rollback probado.',
  'El motor ejecuta canary si la licencia declara esa estrategia.',
  'Toda actualización va firmada por un responsable humano con aprobación previa.',
  'El estado operacional queda en Updating durante la operación y vuelve a Operational tras Verifying exitoso.',
];

const ROLLBACK = [
  'Plan de rollback obligatorio en cada cambio con riesgo material.',
  'El motor conserva la Golden Image previa durante N versiones.',
  'Rollback de base de datos solo dentro de la ventana PITR declarada.',
  'Rollback de memoria: la versión previa de namespace queda archivada.',
  'Rollback parcial: si solo un componente falla, el motor soporta rollback selectivo.',
];

const AUDITORIA = [
  'Toda orden del Marketplace deja un identificador único.',
  'Toda transición de estado queda registrada con timestamp, actor, motivo y correlación de la orden.',
  'Los logs del Manager y de los Employees no se usan como fuente de auditoría de provisioning: existe un log dedicado.',
  'Exportación periódica cifrada con firma al almacén declarado por Compliance.',
  'Acceso a logs de auditoría solo para Owner y para roles autorizados.',
];

const OBSERVABILIDAD = [
  'Logs estructurados con correlación por orden y por recurso.',
  'Métricas por departamento: latencia, coste de IA, tasa de error, NPS interno, salud agregada.',
  'Trazas distribuidas del flujo Marketplace → Provisioning Engine → Departamento.',
  'Alertas: severidad, responsable y canal declarados. Sin spam.',
  'Dashboards: Executive Director lee estado, dueño del departamento lee detalle.',
];

const ESCALABILIDAD = [
  { ctx: '1 empresa', d: 'Despliegue dedicado o compartido según tier. Latencia local p95 < 200 ms.' },
  { ctx: '10', d: 'Aislamiento por tenant sin degradación, auto-scaling de aplicaciones gestionadas.' },
  { ctx: '100', d: 'Replicación geográfica opcional según Compliance. Latencia p99 < 800 ms.' },
  { ctx: '1000', d: 'Multi-región activo-pasivo o activo-activo según el tier de la empresa. Sharding por dominio funcional.' },
];

const VISION_FUTURA = [
  'Cloud-agnostic: el motor se ejecuta igual sobre Docker Compose, Coolify, Kubernetes, VM, bare metal, NAS o Edge.',
  'Misma Biblia = misma operativa en cualquier proveedor.',
  'Migración entre proveedores sin pérdida de memoria corporativa.',
  'Edge como extensión opcional para departamentos de baja latencia o regulación local.',
  'Bare metal y NAS para empresas con requisitos de residencia del dato.',
];

export function ProvisioningEngineBiblePage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Company · Provisioning Engine"
        title="Provisioning Engine Bible"
        lead="Documento funcional único sobre cómo opera el Provisioning Engine del ecosistema Deptartify. Toda IA del ecosistema debe seguir este contrato."
      />

      <Section title="1. Qué es">
        <p>
          El Provisioning Engine es el motor que materializa cada orden
          aprobada del Marketplace. Traduce un departamento solicitado en
          recursos vivos: Manager, Employees, Corporate Memory, Conectores,
          Skills y Applications, dentro del tenant de la empresa y bajo la
          Biblia de cada componente.
        </p>
        <p>
          Es el único actor autorizado para desplegar, actualizar o suspender
          recursos de un departamento. Su trabajo deja huella auditable,
          respeta el Change Management y opera como un contrato, no como una
          caja negra.
        </p>
      </Section>

      <Section title="2. Qué NO es">
        <Callout tone="warn" title="Lo que el Provisioning Engine no es">
          <BulletList items={QUE_NO_ES} />
        </Callout>
      </Section>

      <Section title="3. Filosofía">
        <BulletList items={FILOSOFIA} />
        <Callout tone="rule" title="Cloud-agnostic">
          <p>
            La promesa de comportamiento del motor no depende del proveedor
            de infraestructura. Cambiar de cloud no obliga a reescribir las
            Bibles ni a reentrenar agentes.
          </p>
        </Callout>
      </Section>

      <Section title="4. Flujo completo">
        <p>
          Un cliente recorre el siguiente camino cuando contrata un
          departamento. Cada paso es auditado, idempotente y replicable.
        </p>
        <Table rows={[['Etapa', 'Descripción'], ...FLUJO.map((f) => [f.ctx, f.d])]} />
      </Section>

      <Section title="5. Provisioning Lifecycle">
        <p>
          Once estados con condiciones estrictas. Toda transición pasa por
          el motor. Saltarse un estado se considera bug.
        </p>
        <Table rows={[['Estado', 'Descripción'], ...LIFECYCLE.map((l) => [l.ctx, l.d])]} />
      </Section>

      <Section title="6. Organización">
        <Table rows={[['Concepto', 'Descripción'], ...ORGANIZACION.map((o) => [o.ctx, o.d])]} />
      </Section>

      <Section title="7. Dominios">
        <p>
          Cada empresa tiene un mapa de dominios propio. El motor gestiona
          su declaración, validación, certificados y DNS.
        </p>
        <Table rows={[['Dominio', 'Uso'], ...DOMINIOS.map((d) => [d.ctx, d.d])]} />
      </Section>

      <Section title="8. Golden Image">
        <p>
          La Golden Image es el origen determinista de cualquier despliegue.
          El motor nunca improvisa: elige imagen, ejecuta y verifica.
        </p>
        <Table rows={[['Capacidad', 'Descripción'], ...GOLDEN_IMAGE.map((g) => [g.ctx, g.d])]} />
        <Callout tone="rule" title="Regla">
          <p>
            Una Bible activa equivale a una Golden Image activa. No se
            modifica en caliente. Toda corrección es una nueva versión de la
            misma imagen.
          </p>
        </Callout>
      </Section>

      <Section title="9. Base de datos">
        <BulletList items={BASE_DE_DATOS} />
      </Section>

      <Section title="10. Storage">
        <BulletList items={STORAGE} />
      </Section>

      <Section title="11. OpenCloud Runtime">
        <BulletList items={RUNTIME} />
      </Section>

      <Section title="12. Executive Director">
        <p>
          El Executive Director consume el resultado del Provisioning
          Engine. Su relación con el motor es de cliente estricto.
        </p>
        <BulletList items={EXECUTIVE_DIRECTOR} />
      </Section>

      <Section title="13. Department Installation">
        <p>
          Cuando un departamento se instala, el motor materializa un
          paquete integral de capacidades:
        </p>
        <Table rows={[['Componente', 'Descripción'], ...DEPARTMENT_INSTALLATION.map((d) => [d.ctx, d.d])]} />
      </Section>

      <Section title="14. Applications">
        <p>
          Applications se aprovisionan según la licencia del departamento
          y se integran al namespace del tenant. La lista viva pertenece al
          Marketplace; la Biblia declara las familias esperables:
        </p>
        <BulletList items={APPLICATIONS} />
      </Section>

      <Section title="15. Connectors">
        <BulletList items={CONNECTORS} />
      </Section>

      <Section title="16. AI Providers">
        <BulletList items={AI_PROVIDERS} />
      </Section>

      <Section title="17. MCP">
        <Table rows={[['Capacidad', 'Descripción'], ...MCP.map((m) => [m.ctx, m.d])]} />
      </Section>

      <Section title="18. Corporate Memory">
        <p>
          La Corporate Memory se materializa como namespace jerárquico
          dentro del tenant. El motor respeta cada nivel.
        </p>
        <Table rows={[['Nivel', 'Descripción'], ...CORPORATE_MEMORY.map((c) => [c.ctx, c.d])]} />
      </Section>

      <Section title="19. Quick Actions">
        <BulletList items={QUICK_ACTIONS} />
      </Section>

      <Section title="20. Health Checks">
        <p>
          Cada vez que el motor termina una transición ejecuta una batería
          de health checks. Si alguno falla, el flujo se detiene y la orden
          se rechaza con diagnóstico.
        </p>
        <Table rows={[['Capa', 'Comprobación'], ...HEALTH_CHECKS.map((h) => [h.ctx, h.d])]} />
      </Section>

      <Section title="21. Licencias">
        <Table rows={[['Acción', 'Contrato'], ...LICENCIAS.map((l) => [l.ctx, l.d])]} />
      </Section>

      <Section title="22. Actualizaciones">
        <BulletList items={ACTUALIZACIONES} />
      </Section>

      <Section title="23. Rollback">
        <BulletList items={ROLLBACK} />
      </Section>

      <Section title="24. Auditoría">
        <BulletList items={AUDITORIA} />
      </Section>

      <Section title="25. Observabilidad">
        <BulletList items={OBSERVABILIDAD} />
      </Section>

      <Section title="26. Escalabilidad">
        <Table rows={[['Escala', 'Compromisos'], ...ESCALABILIDAD.map((e) => [e.ctx, e.d])]} />
      </Section>

      <Section title="27. Visión futura">
        <BulletList items={VISION_FUTURA} />
        <Callout tone="rule" title="El ideal">
          <p>
            Cualquier empresa, en cualquier proveedor de infraestructura,
            bajo cumplimiento equivalente, con el mismo comportamiento
            observable: misma Biblia, misma operativa, misma trazabilidad.
          </p>
        </Callout>
      </Section>

      <Section title="Resumen ejecutivo">
        <BulletList
          items={[
            'Materializa órdenes del Marketplace en departamentos operativos.',
            'Es el único actor autorizado para desplegar, actualizar o suspender recursos.',
            'Opera con idempotencia, auditoría y rollback obligatorio.',
            'Mantiene paridad entre cuentas vía Golden Image versionada.',
            'Garantiza Quick Actions visibles el primer día.',
            'Health Checks activos antes de Operational.',
            'Cloud-agnostic: Compose, Coolify, Kubernetes, VM, bare metal, NAS o Edge.',
          ]}
        />
      </Section>
    </>
  );
}
