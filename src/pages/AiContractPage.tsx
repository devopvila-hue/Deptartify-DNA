import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList, Table } from '../components/Prose';


const COMPONENT_FORBIDDEN = [
  'PrimaryButton',
  'ActionButton',
  'HeroButton',
  'FancyCard',
  'GlassCard',
  'PremiumCard',
  'ExecutiveButton',
  'MagicModal',
  'SuperDrawer',
];

const PROHIBITED_PATTERNS = [
  { ctx: 'Valores arbitrarios', bad: 'padding: 17px', good: 'padding: var(--space-4)' },
  { ctx: 'Spacing libre', bad: 'margin: 13px', good: 'margin: var(--space-3)' },
  { ctx: 'Radius personalizado', bad: 'border-radius: 11px', good: 'border-radius: var(--radius-md)' },
  { ctx: 'Shadow a medida', bad: 'box-shadow: 0 4px 16px rgba(...)', good: 'box-shadow: var(--shadow-card)' },
  { ctx: 'Color hex directo', bad: 'color: #E5E5E5', good: 'color: var(--color-fg-4)' },
  { ctx: 'Blur sin token', bad: 'backdrop-filter: blur(20px)', good: 'backdrop-filter: var(--glass-blur)' },
];

const FORBIDDEN_DESIGNS = [
  'Material Design — sin aprobación explícita.',
  'Flowbite — sin aprobación explícita.',
  'Tailwind Demo — sin aprobación explícita.',
  'Apple UI — solo navegación como referencia, no se replica.',
  'shadcn variantes — sin aprobación explícita.',
  'Glass exagerado — usar solo el lenguaje Premium Glass del DNA.',
  'Neumorphism — prohibido.',
  'Skeuomorphism — prohibido.',
];

const CREATION_STEPS = [
  'Proponer el componente con descripción, casos de uso y razón.',
  'Documentarlo en Deptartify-DNA siguiendo la anatomía canónica.',
  'Aprobarlo (revisión visual + coherencia con tokens).',
  'Implementarlo en el producto destino.',
  'Reutilizarlo — nunca reimplementarlo en cada producto.',
];

const REFACTOR_RULES = [
  'Nunca modificar un componente global porque una pantalla concreta lo necesite.',
  'Si una pantalla tiene un requisito que el componente no cubre, se documenta como gap.',
  'El gap se resuelve en el DNA primero, no en la pantalla.',
  'Romper el sistema para encajar una pantalla es siempre un error.',
];

export function AiContractPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Company · AI Implementation Contract"
        title="AI Implementation Contract"
        lead="Norma oficial para todos los agentes que trabajen sobre cualquier repositorio Deptartify. Si un agente ignora este contrato, su trabajo se rechaza."
      />

      <Section title="Source of Truth">
        <p>
          Deptartify-DNA es la única fuente oficial del diseño. Antes de
          modificar cualquier producto Deptartify, el agente debe consultar
          primero este repositorio.
        </p>
        <BulletList
          items={[
            'departia — landing pública.',
            'opencloud-client — aplicación autenticada.',
            'Cualquier producto Deptartify futuro.',
          ]}
        />
        <Callout tone="rule" title="Regla de oro">
          <p>
            Si un componente no existe en Deptartify-DNA, primero se documenta
            aquí. Después se implementa en destino. Nunca al revés.
          </p>
        </Callout>
      </Section>

      <Section title="Component Policy">
        <p>
          Si un componente existe en el DNA, debe reutilizarse exactamente como
          está documentado. Ningún agente tiene permiso para crear variantes
          locales con nombres propios.
        </p>
        <Callout tone="warn" title="Nombres prohibidos">
          <p>
            Cualquier PR que introduzca un componente con uno de estos nombres
            se rechaza sin revisión adicional:
          </p>
          <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm text-fg-3">
            {COMPONENT_FORBIDDEN.map((n) => (
              <li key={n} className="font-mono text-xs">{n}</li>
            ))}
          </ul>
        </Callout>
        <p className="mt-4">
          Si necesitas una variante, primero se documenta en el DNA, después se
          aprueba, después se implementa. Nunca se crea un componente local con
          un nombre distinto al del DNA.
        </p>
      </Section>

      <Section title="Token Policy">
        <p>
          Ningún valor de CSS, Tailwind config, inline style o tema puede ser
          arbitrario. Todo valor numérico proviene de un Design Token definido
          en <code className="font-mono text-sm">Deptartify-DNA</code>.
        </p>
        <Table
          rows={[
            ['Tipo', 'Prohibido', 'Correcto'],
            ...PROHIBITED_PATTERNS.map((p) => [p.ctx, p.bad, p.good]),
          ]}
        />
        <Callout tone="rule" title="Excepción">
          <p>
            Si un valor no existe en el DNA, primero se añade como token. No se
            usa el valor arbitrario "mientras tanto". El "mientras tanto" dura
            hasta que el token se aprueba.
          </p>
        </Callout>
      </Section>

      <Section title="Color Policy">
        <p>
          La paleta oficial está cerrada. Ningún agente puede introducir colores
          adicionales. Solo se permite el uso de:
        </p>
        <BulletList
          items={[
            'Brand Black — fondo principal.',
            'Accent Lime (#CCFF00) — acento único.',
            'Neutral Palette — definidos en ColorsPage.',
          ]}
        />
        <p className="mt-4">
          Ningún agente puede añadir azules, violetas, rosas, verdes alternativos
          o degradados. Ningún agente puede blanquear el fondo. El negro es el
          fondo, sin excepciones.
        </p>
      </Section>

      <Section title="Design Policy">
        <p>
          Ningún agente puede importar o inspirarse en estos sistemas sin
          aprobación explícita del dueño del producto:
        </p>
        <ul className="mt-3 space-y-2 text-sm">
          {FORBIDDEN_DESIGNS.map((f) => (
            <li key={f} className="flex gap-3">
              <span aria-hidden="true" className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-rose shrink-0" />
              <span className="text-fg-3">{f}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Component Creation Policy">
        <p>
          Si un componente no existe en el DNA, sigue este orden sin saltarse
          ningún paso:
        </p>
        <ol className="mt-4 space-y-3">
          {CREATION_STEPS.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent text-xs font-medium text-accent">
                {i + 1}
              </span>
              <span className="text-fg-3 pt-1">{step}</span>
            </li>
          ))}
        </ol>
        <Callout tone="warn" title="Prohibido">
          <p>
            Nunca implementar un componente directamente en otro repositorio. Si
            lo haces, aunque funcione, se rechaza el PR y se solicita refactor.
          </p>
        </Callout>
      </Section>

      <Section title="Refactor Policy">
        <p>
          Regla innegociable: los componentes globales no se modifican para
          adaptarse a una pantalla concreta.
        </p>
        <BulletList items={REFACTOR_RULES} />
      </Section>

      <Section title="Prompt Policy">
        <p>
          Todo prompt futuro que un agente reciba para trabajar sobre Deptartify
          debe seguir esta regla. Sin esta cláusula, el agente no tiene permiso
          de actuar.
        </p>
        <div className="surface-2 px-6 py-5 mt-4 border-l-2 border-accent">
          <p className="eyebrow mb-3">Plantilla obligatoria</p>
          <pre className="text-fg-2 text-sm leading-relaxed font-mono whitespace-pre-wrap">{`Lee primero Deptartify-DNA.

Respeta estrictamente:
  - Componentes
  - Tokens
  - Layouts
  - Motion
  - Copy
  - Accesibilidad
  - Premium Glass

No inventes variantes.

Si algo no existe, detente y propón añadirlo primero al DNA.`}</pre>
        </div>
        <Callout tone="rule" title="Cómo invocar al agente">
          <p>
            Antes de cualquier tarea, copia este bloque al inicio del prompt.
            Sin este preámbulo, el agente no debe tomar decisiones de diseño.
          </p>
        </Callout>
      </Section>

      <Section title="Consecuencias de incumplimiento">
        <BulletList
          items={[
            'PR con valores arbitrarios → rechazo automático.',
            'PR con componentes locales con nombres no-DNA → rechazo.',
            'PR con colores fuera de paleta → rechazo.',
            'PR con animaciones fuera de motion tokens → rechazo.',
            'PR que rompe un componente global → rollback y refactor.',
          ]}
        />
      </Section>

      <Section title="Cuándo este contrato se relaja">
        <p>
          Solo en una situación: exploración de prototipos internos que no
          lleguen a producción. Cualquier cosa que se publique, se clone o se
          reuse en otro producto Deptartify vuelve al contrato.
        </p>
      </Section>

      <Section title="Documentación complementaria obligatoria">
        <p>
          Este contrato define <strong>cómo debe comportarse un agente</strong>.
          El <strong>qué hace el Executive Director</strong> está documentado en
          la Executive Director Bible. Cualquier agente que interactúe con el
          Director Ejecutivo debe leer ambos documentos antes de actuar.
        </p>
        <ul className="mt-4 space-y-2">
          <li>
            <a href="/company/executive-director" className="text-accent hover:opacity-80">Executive Director Bible →</a>
          </li>
          <li>
            <a href="/landing" className="text-accent hover:opacity-80">Landing Guidelines →</a>
          </li>
          <li>
            <a href="/application" className="text-accent hover:opacity-80">Application Guidelines →</a>
          </li>
        </ul>
      </Section>
    </>
  );
}
