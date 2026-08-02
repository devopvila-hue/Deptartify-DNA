import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList, Table } from '../components/Prose';

const QUE_NO_ES = [
  'No vende agentes IA sueltos.',
  'No vende modelos.',
  'No vende prompts.',
  'No vende automatizaciones aisladas.',
  'No vende créditos por uso de IA.',
  'No es una App Store genérica sin gobierno.',
  'No es un marketplace de terceros sin contrato de empresa.',
  'No es el sitio donde el usuario negocia departamento a departamento — eso es Provisioning con aprobación humana.',
];

const FILOSOFIA = [
  'Deptartify vende capacidad empresarial completa, no piezas.',
  'OpenCloud instala esa capacidad como un departamento operativo.',
  'Cada departamento representa un equipo de trabajo, no una herramienta.',
  'La promesa de marca se mantiene porque el cliente compra un comportamiento, no una API.',
  'Las dependencias críticas llegan resueltas: manager, empleados, conectores, skills y aplicaciones.',
  'El resultado es: un clic, una empresa operativa.',
];

const DEPARTMENT_CATALOG = [
  { ctx: 'nombre', d: 'Identificador estable y versionado (ej. marketing@v1.4.0).' },
  { ctx: 'descripción', d: 'Qué hace el departamento, qué problema resuelve, qué promete.' },
  { ctx: 'categoría', d: 'Área funcional (Marketing, Ventas, Customer Success, Finance, HR, Legal, Operations, IT, Analytics, Product, Procurement, Compliance, Security, Data, AI Engineering).' },
  { ctx: 'versión', d: 'Semántica (MAJOR.MINOR.PATCH).' },
  { ctx: 'licencia', d: 'Nivel (Starter, Professional, Business, Enterprise).' },
  { ctx: 'manager', d: 'Rol IA único responsable del departamento.' },
  { ctx: 'empleados IA', d: 'Sub-agentes especializados que el manager coordina.' },
  { ctx: 'connectors compatibles', d: 'Lista de conexiones externas declaradas y verificadas.' },
  { ctx: 'skills compatibles', d: 'Capacidades reutilizables que el departamento utiliza.' },
  { ctx: 'applications compatibles', d: 'Aplicaciones completas que el departamento puede integrar.' },
  { ctx: 'dependencias', d: 'Otros departamentos, conectores o skills requeridos.' },
  { ctx: 'requisitos', d: 'Connectors obligatorios, datos necesarios, aprobaciones regulatorias.' },
];

const LIFECYCLE = [
  { ctx: 'Available', d: 'Departamento publicado en el catálogo del Marketplace. Visible para cuentas con permiso. Sin recursos asignados todavía.' },
  { ctx: 'Installed', d: 'La cuenta lo ha seleccionado. Los artefactos están descargados. Aún sin licencia activa.' },
  { ctx: 'Licensed', d: 'La empresa ha adquirido la licencia. El Provisioning Engine ha validado el derecho. Recursos asignados al workspace.' },
  { ctx: 'Provisioned', d: 'El Provisioning Engine ha desplegado manager, empleados, conectores requeridos y skills base.' },
  { ctx: 'Configured', d: 'Se han aplicado los parámetros de la organización: branding, idioma, calendarios, identidades, preferencias.' },
  { ctx: 'Onboarding', d: 'El departamento solicita la información necesaria para operar (memoria, objetivos, KPIs). Estado transitorio hasta validar el onboarding.' },
  { ctx: 'Ready', d: 'Onboarding completado. El manager coordina employees pero la empresa no lo ha activado todavía.' },
  { ctx: 'Active', d: 'Departamento operativo. El manager y sus employees ejecutan tareas, responden al Executive Director, generan Quick Actions.' },
  { ctx: 'Suspended', d: 'Licencia vencida, falta de pago o decisión administrativa. Estado preservado, datos conservados, pero sin ejecución. Reversible.' },
  { ctx: 'Removed', d: 'Eliminación explícita solicitada por la empresa. Conserva historial archivado durante la ventana legal, pero el departamento deja de existir en el workspace activo.' },
];

const INSTALACION_FLUJO = [
  { ctx: 'Marketplace', d: 'El usuario navega el catálogo desde la app, lee la descripción y ve requisitos.' },
  { ctx: 'Compra', d: 'Selecciona licencia (Starter, Professional, Business, Enterprise). Confirma con el método de pago.' },
  { ctx: 'Provisioning Engine', d: 'Recibe la orden, valida el derecho, asigna recursos y dispara el despliegue.' },
  { ctx: 'Manager', d: 'Manager del departamento se instancia en el workspace.' },
  { ctx: 'Employees', d: 'Empleados IA especializados quedan disponibles bajo coordinación del manager.' },
  { ctx: 'Corporate Memory', d: 'Se inicializa la memoria corporativa del departamento en su namespace propio.' },
  { ctx: 'Quick Actions', d: 'El manager propone Quick Actions iniciales tras onboarding.' },
  { ctx: 'Departamento operativo', d: 'El departamento queda Ready, esperando activación por parte del usuario.' },
];

const LICENCIAS = [
  {
    ctx: 'Starter',
    d: 'Capacidad esencial. Manager + 2-3 employees. Conectores limitados. Skills base. Ideal para una necesidad puntual o un solo equipo.',
  },
  {
    ctx: 'Professional',
    d: 'Capacidad ampliada. Manager + 5-7 employees. Conjunto completo de conectores y skills del departamento. Onboarding guiado.',
  },
  {
    ctx: 'Business',
    d: 'Capacidad multi-área. Employees especializados por sub-función. Integración con varios Applications y Connectors de pago. Soporte prioritario.',
  },
  {
    ctx: 'Enterprise',
    d: 'Capacidad completa. Manager + employees extendidos. SLA dedicado, controles Compliance y Security reforzados, integraciones a medida y roadmap compartido.',
  },
];

const EVOLUCION = [
  'El usuario mantiene el historial del departamento: nunca se pierde trabajo.',
  'La promoción entre licencias añade capacidad, no reemplaza lo existente.',
  'Los empleados IA se amplían siguiendo la jerarquía del Manager.',
  'Los nuevos connectors se otorgan según el nivel de licencia.',
  'Los SKUs y la facturación reflejan la diferencia entre empleados activos.',
  'Las comunicaciones cambian con el nivel.',
  'El cambio de licencia es no destructivo.',
];

const SUSPENSION = [
  'Se preserva la configuración completa del departamento.',
  'Se preserva la Corporate Memory escrita durante el periodo.',
  'Se preservan los workflows declarados (no se ejecutan, pero persisten).',
  'Se preserva el historial completo de tareas, conversaciones y outputs.',
  'Se preservan los empleados IA (no se eliminan, quedan inactivos).',
  'El Manager deja de operar pero conserva su identidad y su rol.',
  'La licencia puede renovarse y el departamento vuelve a Active sin perder nada.',
];

const MANAGER = [
  'Cada departamento posee un único Manager.',
  'El Manager es el interlocutor válido del Executive Director.',
  'El Executive Director nunca interactúa con un empleado individual.',
  'El Manager decide qué employees lanzar según la tarea.',
  'El Manager mantiene la coherencia del departamento respecto a su Bible.',
  'El Manager se actualiza, versiona y migra de forma atómica.',
];

const EMPLOYEES = [
  'Los empleados IA pertenecen a un único Manager.',
  'Nunca se venden individualmente.',
  'Su rol está declarado en la Bible del departamento.',
  'Su comportamiento se evalúa respecto a la Bible.',
  'Su ciclo de vida (alta, baja, promoción) lo decide el Manager dentro de la jerarquía.',
  'Una vez licenciado el departamento, los employees quedan disponibles para coordinarse, no para comercializarse por separado.',
];

const CONNECTORS_PAPEL = [
  'Conexión declarativa con sistemas externos.',
  'Aislamiento multi-tenant con credenciales por organización.',
  'Validación Compliance y Security antes de activar.',
  'Renovación de credenciales auditada.',
  'Observabilidad como cualquier otro componente crítico.',
];

const CONNECTORS_EJEMPLOS = [
  'Google Workspace', 'Microsoft 365',
  'Slack', 'Microsoft Teams',
  'GitHub', 'GitLab',
  'Stripe', 'Plaid',
  'HubSpot', 'Twenty CRM',
  'Salesforce', 'Pipedrive',
];

const SKILLS_PAPEL = [
  'Capacidades reutilizables entre departamentos.',
  'Aplican AI Contract como línea base.',
  'Evaluadas, versionadas y observadas.',
  'Sin estado propio — operan sobre el contexto del departamento que las invoca.',
];

const SKILLS_EJEMPLOS = [
  'OCR', 'Vision', 'Speech (TTS/STT)',
  'SEO técnico y semántico', 'Translation', 'Summaries',
  'Reasoning (chain-of-thought y verificación)', 'Sentiment', 'Classification',
  'Retrieval (RAG sobre documentos internos)', 'Embeddings', 'Tool use seguro',
];

const APPLICATIONS = [
  'Twenty CRM', 'ERPNext',
  'Plane', 'OpenProject',
  'Evolution API', 'Cal',
  'Documenso', 'Mattermost',
  'n8n', 'Coolify',
  'Mautic', 'Plausible',
];

const PROVISIONING = [
  { ctx: 'Recibe', d: 'Orden de instalación o upgrade de licencia.' },
  { ctx: 'Valida', d: 'Derecho, restricciones, dependencias, aprobaciones.' },
  { ctx: 'Reserva', d: 'Recursos, slots de connectors, presupuestos, identidades.' },
  { ctx: 'Despliega', d: 'Manager, employees, connectors, skills, namespace de memoria.' },
  { ctx: 'Aplica', d: 'Configuración de organización: branding, idioma, calendario.' },
  { ctx: 'Notifica', d: 'Al usuario y al Executive Director.' },
  { ctx: 'Mantiene', d: 'Cambios, upgrades y rollback bajo el mismo flujo.' },
];

const GOLDEN_IMAGE = [
  'Asegura paridad entre cuentas en el mismo tier.',
  'Permite reproducir el comportamiento de un departamento en cualquier organización nueva.',
  'Sirve como base para auditoría y rollback.',
  'Se versiona con la Bible: una Bible activa es la Golden Image activa.',
  'Nunca se modifica en caliente — cualquier cambio requiere versión.',
];

const QUICK_ACTIONS = [
  'El chat del departamento NUNCA aparece vacío.',
  'Las acciones dependen de onboarding, KPIs, memoria, documentos, calendario, objetivos, tareas y estado.',
  'Cada acción es ejecutable, no un prompt.',
  'Pueden lanzar workflows, coordinar managers, invocar skills o leer/escribir memoria.',
  'El Executive Director las genera dinámicamente en cada entrada de sesión.',
];

const EXECUTIVE_INTERACTION = [
  {
    ctx: 'Recomendación de departamento nuevo',
    d: 'Cuando detecta una necesidad recurrente sin dueño, el Executive Director la traduce en propuesta de Marketplace y la presenta al usuario con su Bible y coste aproximado.',
  },
  {
    ctx: 'Recomendación de upgrade',
    d: 'Cuando el departamento opera cerca del límite o necesita employees nuevos, sugiere subir de licencia con justificación.',
  },
  {
    ctx: 'Recomendación de aplicaciones',
    d: 'Cuando un departamento necesita capacidad externa (un CRM, un ERPNext, un Calendar) propone la app y el connector correspondiente.',
  },
  {
    ctx: 'Recomendación de skills',
    d: 'Cuando una tarea se repite, propone añadir una Skill reutilizable.',
  },
  {
    ctx: 'Sin auto-instalación',
    d: 'Executive Director nunca instala nada sin aprobación explícita del usuario.',
  },
];

const PRICING = [
  'Deptartify vende capacidad empresarial completa.',
  'OpenCloud instala esa capacidad como un departamento.',
  'No se factura por IA consumida.',
  'No se factura por tokens.',
  'No se factura por número de prompts.',
  'El precio se asocia al equipo de trabajo — Manager + employees — con sus connectors y skills.',
  'La licencia es empresarial, no por uso.',
  'El cliente sabe qué compra: un departamento con empleados, no una API.',
];

const VISION = [
  'Catálogo navegable.',
  'Documentación y Bible visibles antes de comprar.',
  'Instalación con un clic.',
  'Activación y onboarding guiado.',
  'Suspensión reversible en lugar de cancelación.',
  'Empresa operativa sin integraciones manuales.',
];

export function MarketplaceBiblePage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Company · Marketplace"
        title="Department Marketplace Bible"
        lead="Documento funcional único sobre cómo opera el Marketplace interno de departamentos de Deptartify instalado por OpenCloud. Toda IA del ecosistema debe seguir este contrato."
      />

      <Section title="1. Qué es">
        <p>
          El Department Marketplace es el sistema mediante el cual OpenCloud
          instala, licencia, suspende y amplía departamentos completos. Cada
          departamento es un equipo de trabajo empaquetado: manager, empleados,
          conectores, skills, applications y memoria corporativa ya enlazados.
        </p>
        <p>
          Resuelve el problema de construir capacidad empresarial pieza a
          pieza: en lugar de integrar diez herramientas para tener un
          Marketing operativo, el Marketplace lo entrega como una sola unidad
          funcional que arranca con un clic.
        </p>
      </Section>

      <Section title="2. Qué NO es">
        <Callout tone="warn" title="Lo que el Marketplace no es">
          <BulletList items={QUE_NO_ES} />
        </Callout>
      </Section>

      <Section title="3. Filosofía">
        <BulletList items={FILOSOFIA} />
      </Section>

      <Section title="4. Department Catalog">
        <p>
          El catálogo es la única fuente de verdad sobre lo que el Marketplace
          ofrece. Cada departamento se documenta con la siguiente ficha:
        </p>
        <Table rows={[['Campo', 'Descripción'], ...DEPARTMENT_CATALOG.map((c) => [c.ctx, c.d])]} />
      </Section>

      <Section title="5. Department Lifecycle">
        <p>
          El ciclo de vida es estricto. Cada estado tiene una condición de
          entrada y una condición de salida. Pasar de un estado a otro se
          hace siempre a través del Provisioning Engine.
        </p>
        <Table rows={[['Estado', 'Descripción'], ...LIFECYCLE.map((l) => [l.ctx, l.d])]} />
      </Section>

      <Section title="6. Instalación">
        <p>
          La instalación sigue un flujo lineal, no negociable. Ningún paso
          puede saltarse sin afectar la coherencia del departamento.
        </p>
        <Table rows={[['Paso', 'Descripción'], ...INSTALACION_FLUJO.map((i) => [i.ctx, i.d])]} />
      </Section>

      <Section title="7. Licencias">
        <p>
          Las licencias se definen por nivel de capacidad, no por uso.
          OpenCloud no factura por tokens ni por prompts. Cada nivel añade
          capacidad al mismo departamento, nunca lo reemplaza.
        </p>
        <Table rows={[['Licencia', 'Filosofía'], ...LICENCIAS.map((l) => [l.ctx, l.d])]} />
      </Section>

      <Section title="8. Evolución">
        <p>
          Un departamento puede crecer de licencia manteniendo todo lo que
          ya escribía. La evolución añade, no sustituye.
        </p>
        <Callout tone="rule" title="Principio de no-sustitución">
          <p>
            Cuando un departamento sube de Starter a Professional y luego a
            Enterprise, el historial, la memoria, los workflows y los
            empleados activos se conservan. Los nuevos empleados se suman al
            Manager existente, no reemplazan al departamento.
          </p>
        </Callout>
        <BulletList items={EVOLUCION} />
      </Section>

      <Section title="9. Suspensión">
        <p>
          Cuando una licencia expira o se pausa administrativamente, el
          departamento pasa a Suspended. Suspended no es Removed.
        </p>
        <BulletList items={SUSPENSION} />
        <Callout tone="rule" title="Reversibilidad">
          <p>
            Suspended es un estado reversible. La empresa puede renovar la
            licencia y volver a Active sin pérdida de contexto.
          </p>
        </Callout>
      </Section>

      <Section title="10. Department Manager">
        <BulletList items={MANAGER} />
      </Section>

      <Section title="11. Employees">
        <BulletList items={EMPLOYEES} />
      </Section>

      <Section title="12. Connectors">
        <h3 className="h2 mt-2 mb-4">Papel</h3>
        <BulletList items={CONNECTORS_PAPEL} />
        <h3 className="h2 mt-10 mb-4">Ejemplos</h3>
        <BulletList items={CONNECTORS_EJEMPLOS} />
      </Section>

      <Section title="13. Skills">
        <h3 className="h2 mt-2 mb-4">Papel</h3>
        <BulletList items={SKILLS_PAPEL} />
        <h3 className="h2 mt-10 mb-4">Ejemplos</h3>
        <BulletList items={SKILLS_EJEMPLOS} />
      </Section>

      <Section title="14. Applications">
        <p>
          Applications son productos completos que el departamento puede
          usar. Un mismo Application puede ser compartido por varios
          departamentos licenciados, con su namespace aislado.
        </p>
        <BulletList items={APPLICATIONS} />
      </Section>

      <Section title="15. Provisioning Engine">
        <p>
          El Provisioning Engine es el único actor autorizado para desplegar,
          actualizar o suspender un departamento. El Marketplace delega todo
          el despliegue real en este motor y nunca toca recursos del
          workspace directamente.
        </p>
        <Table rows={[['Etapa', 'Descripción'], ...PROVISIONING.map((p) => [p.ctx, p.d])]} />
        <Callout tone="rule" title="Contrato">
          <p>
            Todo cambio de estado de un departamento pasa por el Provisioning
            Engine. Cambios manuales fuera de este contrato se consideran
            bug y deben revertirse.
          </p>
        </Callout>
      </Section>

      <Section title="16. Golden Image">
        <p>
          La Golden Image es la imagen base inmutable de cada versión de
          cada departamento. Su comportamiento esperado:
        </p>
        <BulletList items={GOLDEN_IMAGE} />
        <Callout tone="note" title="No implementación aquí">
          <p>
            Esta página documenta el comportamiento funcional. La
            materialización técnica de la Golden Image pertenece a la
            fase de implementación del Provisioning Engine.
          </p>
        </Callout>
      </Section>

      <Section title="17. Quick Actions">
        <p>
          Todo departamento activo genera Quick Actions. El Marketplace
          respeta este contrato: ningún departamento entregado por el
          Marketplace arranca sin Quick Actions visibles.
        </p>
        <BulletList items={QUICK_ACTIONS} />
      </Section>

      <Section title="18. Executive Director">
        <p>
          El Executive Director es el principal consumidor del Marketplace
          desde la app. Su interacción con el Marketplace se ciñe a
          recomendaciones explícitas: nunca instala nada por su cuenta.
        </p>
        <Table rows={[['Acción', 'Comportamiento'], ...EXECUTIVE_INTERACTION.map((e) => [e.ctx, e.d])]} />
      </Section>

      <Section title="19. Pricing Philosophy">
        <BulletList items={PRICING} />
        <Callout tone="warn" title="Línea roja">
          <p>
            Cualquier variante de pricing basada en uso de IA, en tokens o en
            prompts rompe la filosofía del producto y debe rechazarse.
          </p>
        </Callout>
      </Section>

      <Section title="20. Visión futura">
        <p>
          El Marketplace es un catálogo empresarial navegable y accionable.
        </p>
        <BulletList items={VISION} />
        <Callout tone="rule" title="El ideal">
          <p>
            El horizonte es que cualquier empresa pueda estar operativa con
            un clic: contratar Marketing, Sales, Customer Success, Finance y
            Operaciones en una sola compra y ver cada departamento vivo, con
            memoria, empleados y Quick Actions listas el primer día.
          </p>
        </Callout>
      </Section>

      <Section title="Resumen ejecutivo">
        <BulletList
          items={[
            'El Marketplace entrega departamentos completos, no piezas sueltas.',
            'Cada departamento se licencia, no se alquila por tokens.',
            'El ciclo de vida es estricto y reversible en suspensión.',
            'El Provisioning Engine es el único actor que despliega o retira departamentos.',
            'La Golden Image mantiene paridad entre cuentas del mismo nivel.',
            'Quick Actions nunca aparece vacío en un departamento activo.',
            'El Executive Director recomienda, nunca instala sin aprobación.',
            'La promesa de marca se mantiene: el cliente compra un equipo, no una API.',
          ]}
        />
      </Section>
    </>
  );
}
