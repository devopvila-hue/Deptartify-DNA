import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList } from '../components/Prose';

interface LayoutEntry {
  name: string;
  purpose: string;
  anatomy: string[];
  responsive: string;
  usedIn: string[];
}

const LAYOUTS: LayoutEntry[] = [
  {
    name: 'Landing',
    purpose: 'Página pública. Captura atención, explica Deptartify, lleva a la app.',
    anatomy: [
      'Hero full-width con eyebrow + display-1 + lead + CTA primaria + CTA secundaria.',
      'Sección "Qué es" con 3 cards (Marca / Producto / Arquitectura).',
      'Sección "Pilares" con 5 cards.',
      'Sección destacada con grid de links a /brand, /design-system, /product.',
      'Footer con logo, links primarios, copy legal.',
    ],
    responsive: 'Mobile-first. Hero apila CTAs. Cards 1 col → sm:2 → md:3.',
    usedIn: ['departia', 'docs.deptartify.com (home)'],
  },
  {
    name: 'Dashboard',
    purpose: 'Vista autenticada por defecto. Resumen del estado del workspace.',
    anatomy: [
      'Shell: TopBar + Sidebar.',
      'Header con breadcrumb y acciones contextuales.',
      'Grid 12 col. KPIs arriba (4 cols), actividad en centro (8 cols), departamentos abajo (full).',
      'Cada card respira space-6 horizontal.',
    ],
    responsive: 'Sidebar oculta < md. KPIs 1 col → sm:2 → lg:4.',
    usedIn: ['opencloud-client / DashboardPage'],
  },
  {
    name: 'Executive Room',
    purpose: 'Vista operativa de la sala ejecutiva: orquestaciones activas, departamentos, cuellos de botella.',
    anatomy: [
      'Shell estándar.',
      'Header con título + subtítulo.',
      'Grid de 4 KPI tiles.',
      'Sección "Orquestaciones activas" (lista de cards).',
      'Sección "Departamentos" (grid de cards con status).',
      'Sección "Cuellos de botella" (lista priorizada).',
    ],
    responsive: 'KPIs 1 → 2 → 4 cols. Departamentos 1 → 2 → 3.',
    usedIn: ['opencloud-client / ExecutiveRoomPage'],
  },
  {
    name: 'Department',
    purpose: 'Vista de un departamento concreto. Configuración, agentes, salud, conversación.',
    anatomy: [
      'Shell estándar.',
      'Header con nombre del departamento + badge de estado.',
      'Tabs: Overview / Agents / Tasks / Results.',
      'Panel principal con cards apiladas.',
      'Sidebar derecha opcional con acciones (activar/desactivar/regenerar).',
    ],
    responsive: 'Sidebar derecha colapsa bajo lg.',
    usedIn: ['opencloud-client / DepartmentsPage, DepartmentDetailPage'],
  },
  {
    name: 'Chat',
    purpose: 'Conversación con el Executive Director o un agente.',
    anatomy: [
      'Shell con sidebar persistente.',
      'Lista de conversaciones a la izquierda (oculta en móvil).',
      'Stream central de mensajes (user / assistant).',
      'Input fijo abajo, con send/stop toggle.',
      'Panel derecho opcional: contexto (departamento, archivos, agentes activos).',
    ],
    responsive: 'Lista de conversaciones como drawer < lg. Panel derecho como sheet.',
    usedIn: ['opencloud-client / ChatPage'],
  },
  {
    name: 'Settings',
    purpose: 'Configuración personal + organización.',
    anatomy: [
      'Shell estándar.',
      'Tabs verticales: Perfil / Apariencia / Idioma / Notificaciones / Seguridad.',
      'Cada tab con surface + secciones.',
      'Cambios se persisten por blur o por botón "Guardar" explícito.',
    ],
    responsive: 'Tabs laterales → top tabs < md.',
    usedIn: ['opencloud-client / SettingsPage'],
  },
  {
    name: 'Authentication',
    purpose: 'Login, signup, recuperación de contraseña.',
    anatomy: [
      'Pantalla completa sin shell.',
      'Card centrada (max-w-sm) con logo + título + form + CTA secundaria.',
      'Fondo bg, surface-2 en la card.',
      'Links secundarios bajo la card.',
    ],
    responsive: 'Idéntica en todos los breakpoints.',
    usedIn: ['opencloud-client / LoginPage, SignupPage'],
  },
  {
    name: 'Onboarding',
    purpose: 'Wizard de 3 pasos para configurar la empresa.',
    anatomy: [
      'Pantalla completa sin shell.',
      'Stepper de 3 puntos arriba.',
      'Card central (max-w-2xl) con campos del paso.',
      'Botones Atrás / Siguiente / Completar abajo.',
      'Persistencia en cada "Siguiente".',
    ],
    responsive: 'Card ocupa 100% del ancho < sm.',
    usedIn: ['opencloud-client / OnboardingPage'],
  },
  {
    name: 'Documentation',
    purpose: 'Páginas de docs como esta.',
    anatomy: [
      'Shell con sidebar persistente (esta web).',
      'Header con breadcrumb + título + lead.',
      'Secciones apiladas con h1 por sección.',
      'Tablas y callouts intercalados.',
      'Pager prev/next al final.',
    ],
    responsive: 'Sidebar oculto < md. Main a full width.',
    usedIn: ['Deptartify-DNA (todo el sitio)'],
  },
  {
    name: 'Responsive',
    purpose: 'Reglas globales que aplican a todos los layouts anteriores.',
    anatomy: [
      'Breakpoint md (≥768px) introduce sidebar.',
      'Breakpoint lg (≥1024px) introduce el ancho completo del shell.',
      'Mobile-first siempre. Base styles = mobile.',
      'Touch targets ≥ 44×44px en móvil.',
    ],
    responsive: 'Esto ES la estrategia responsive.',
    usedIn: ['Todos los productos'],
  },
];

export function LayoutsPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Layouts"
        title="Layouts"
        lead="Diez layouts canónicos. Cada producto Deptartify elige entre estos; ninguno inventa un layout nuevo."
      />

      <Section title="Principio">
        <p>
          Un layout describe cómo se compone la página: qué zonas existen, cómo se
          ordenan y cómo cambian con el breakpoint. Deptartify-DNA define diez. Cualquier
          producto Deptartify que necesite una página nueva debe elegir uno de estos
          diez — no diseñar el suyo.
        </p>
        <Callout tone="rule" title="Regla">
          <p>
            Si una pantalla nueva no encaja en ninguno de los diez layouts, se documenta
            primero aquí como layout #11, después se implementa.
          </p>
        </Callout>
      </Section>

      {LAYOUTS.map((layout) => (
        <Section key={layout.name} title={layout.name}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="surface-2 px-6 py-5 space-y-4">
              <div>
                <p className="eyebrow">Propósito</p>
                <p className="mt-2 text-fg-3">{layout.purpose}</p>
              </div>
              <div>
                <p className="eyebrow">Anatomía</p>
                <BulletList items={layout.anatomy} />
              </div>
            </div>
            <div className="surface-2 px-6 py-5 space-y-4">
              <div>
                <p className="eyebrow">Responsive</p>
                <p className="mt-2 text-fg-3">{layout.responsive}</p>
              </div>
              <div>
                <p className="eyebrow">Usado en</p>
                <BulletList items={layout.usedIn} />
              </div>
            </div>
          </div>
        </Section>
      ))}

      <Section title="Resumen">
        <BulletList
          items={LAYOUTS.map((l) => `${l.name} — ${l.purpose.split('.')[0]}.`)}
        />
      </Section>
    </>
  );
}
