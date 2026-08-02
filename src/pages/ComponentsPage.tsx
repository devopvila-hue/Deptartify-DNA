import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList, Table } from '../components/Prose';
import { Pager } from '../components/Pager';

type Status = 'documented' | 'partial' | 'gap';

interface ComponentEntry {
  name: string;
  status: Status;
  doc?: string;
  page?: string;
  notes?: string;
}

const COMPONENTS: ComponentEntry[] = [
  // ---- Inputs ----------------------------------------------------
  { name: 'Button', status: 'documented', page: '/design-system/buttons', doc: 'Jerarquía, tamaños, estados, focus, accesibilidad.' },
  { name: 'Icon Button', status: 'partial', notes: 'Existe como patrón en TopBar (menú móvil) y Cards interactivas. Sin página dedicada aún.' },
  { name: 'Input', status: 'documented', page: '/design-system/forms', doc: 'Estilo único: borde 1px line, fondo surface, focus border fg.' },
  { name: 'Textarea', status: 'partial', page: '/design-system/forms', notes: 'Mostrado en Forms como ejemplo. Sin variante error / counter dedicadas.' },
  { name: 'Select', status: 'documented', page: '/design-system/forms', doc: 'Nativo con el mismo lenguaje visual de Input.' },
  { name: 'Checkbox', status: 'documented', page: '/design-system/forms', notes: 'Mostrado dentro de FormsPage. Falta estado indeterminate.' },
  { name: 'Radio', status: 'partial', page: '/design-system/forms', notes: 'Patrón implícito en checkbox group. Sin ejemplo dedicado.' },
  { name: 'Switch', status: 'documented', page: '/design-system/forms', notes: 'Mostrado dentro de FormsPage. Falta estado loading.' },

  // ---- Display ---------------------------------------------------
  { name: 'Badge', status: 'partial', notes: 'Usado en cards de Departments y CRIT-list. Sin catálogo visual dedicado.' },
  { name: 'Chip', status: 'partial', notes: 'Equivalente a Badge en su forma removable. Sin página.' },
  { name: 'Card', status: 'documented', page: '/design-system/cards', doc: 'surface + padding lg + radius lg + line-2 border. Variante interactiva documentada.' },
  { name: 'Modal', status: 'partial', notes: 'No implementado aún en Deptartify. Debe existir en V1.1.' },
  { name: 'Dialog', status: 'gap', notes: 'No implementado. Usar Modal como referencia cuando se cree.' },
  { name: 'Drawer', status: 'partial', notes: 'Implementado en client-portal (NotificationsPanel) y TopBar móvil. Sin página DNA.' },
  { name: 'Sidebar', status: 'documented', page: '/design-system/navigation', doc: 'Solo desktop, sticky, agrupada por secciones, accent en activo.' },
  { name: 'Navbar', status: 'documented', page: '/design-system/navigation', doc: 'TopBar sticky, logo izq, nav centro, CTA der, translúcido con backdrop blur.' },
  { name: 'Breadcrumb', status: 'documented', page: '/design-system/navigation', notes: 'Componente propio del DNA (Breadcrumb.tsx).' },
  { name: 'Tabs', status: 'gap', notes: 'No implementado. Necesario para SettingsPage y CompanyPage.' },
  { name: 'Accordion', status: 'gap', notes: 'No implementado. Útil para secciones largas de docs.' },
  { name: 'Table', status: 'partial', notes: 'Tabla simple como componente Prose (Table). Sin estados sort/select.' },
  { name: 'Pagination', status: 'gap', notes: 'No implementado. Pendiente cuando Tasks/Results lo requiera.' },

  // ---- Feedback --------------------------------------------------
  { name: 'Tooltip', status: 'gap', notes: 'No implementado. Necesario para icon buttons sin label.' },
  { name: 'Popover', status: 'gap', notes: 'No implementado. Necesario para menús contextuales.' },
  { name: 'Toast', status: 'documented', page: '/design-system/feedback', doc: 'Fila con accent dot, surface, mensaje + acción. Cerrado por timeout.' },
  { name: 'Alert', status: 'partial', page: '/design-system/feedback', notes: 'Error state documentado como surface. Falta variante warn/info.' },
  { name: 'Empty State', status: 'documented', page: '/design-system/feedback', doc: 'surface centrada + eyebrow + título + descripción + CTA.' },
  { name: 'Skeleton', status: 'gap', notes: 'No implementado. Usar animate-pulse de Tailwind como fallback hasta V1.1.' },
  { name: 'Loader', status: 'documented', page: '/design-system/feedback', doc: 'Spinner 16-20px con border-accent en arco, etiqueta muted.' },
  { name: 'Progress', status: 'gap', notes: 'No implementado. Necesario para onboarding wizard y long-running tasks.' },

  // ---- Navigation / search ---------------------------------------
  { name: 'Avatar', status: 'partial', notes: 'Usado en TopBar client-portal. Sin catálogo DNA.' },
  { name: 'Dropdown', status: 'gap', notes: 'No implementado. Pendiente para menús de Settings y Topbar.' },
  { name: 'Command Palette', status: 'gap', notes: 'Implementado en client-portal (CommandPalette). Falta documentar el patrón en DNA.' },
  { name: 'Search', status: 'partial', notes: 'Topbar tiene search bar. Sin página dedicada ni estados empty/loading.' },

  // ---- Métricas --------------------------------------------------
  { name: 'KPI Card', status: 'gap', notes: 'Necesario para Executive Room. Patrón a definir: surface + eyebrow + big number + delta.' },
  { name: 'Metric Card', status: 'gap', notes: 'Similar a KPI Card pero con sparkline. Pendiente para Dashboard.' },

  // ---- Lists / feeds ---------------------------------------------
  { name: 'Timeline', status: 'gap', notes: 'Implementado en client-portal (TimelinePage). Patrón DNA pendiente.' },
  { name: 'Activity Feed', status: 'gap', notes: 'Implementado en client-portal (ActivityFeed). Patrón DNA pendiente.' },
  { name: 'Chat Bubble', status: 'gap', notes: 'Necesario para Onboarding conversacional y Executive Director chat.' },

  // ---- Code / docs -----------------------------------------------
  { name: 'Code Block', status: 'partial', notes: 'Code inline (Code) existe en Prose. Falta bloque multilínea con header + copy.' },
  { name: 'Callout', status: 'documented', notes: 'Componente Prose.tsx con 3 tonos (note/rule/warn).' },
  { name: 'Form Layout', status: 'partial', page: '/design-system/forms', notes: 'Patrón label+input+helper documentado. Falta layout multi-step (wizard).' },
  { name: 'Section Header', status: 'documented', notes: 'Componente Section en Prose.tsx: h1 + children.' },
  { name: 'Page Header', status: 'documented', notes: 'Componente PageHeader en Prose.tsx: eyebrow + h1 + lead.' },

  // ---- Estado / status ------------------------------------------
  { name: 'Status Badge', status: 'partial', notes: 'Usado en Tasks y Departments. Sin catálogo DNA.' },
  { name: 'Health Badge', status: 'gap', notes: 'Necesario para Department Health. Patrón: dot color + label.' },

  // ---- Cards específicos de dominio -----------------------------
  { name: 'Department Card', status: 'partial', notes: 'Implementado en client-portal (DepartmentCard). Patrón DNA pendiente.' },
  { name: 'Executive Card', status: 'gap', notes: 'Necesario para Executive Room y Director Executive agent.' },
  { name: 'Orchestration Card', status: 'gap', notes: 'Necesario para lista de orquestaciones.' },
  { name: 'Memory Card', status: 'gap', notes: 'Necesario para listar ficheros de memoria corporativa.' },
  { name: 'Document Card', status: 'gap', notes: 'Necesario para DocumentsPage.' },
  { name: 'Settings Panel', status: 'gap', notes: 'Necesario para SettingsPage estructurada por secciones.' },
];

const SUMMARY = {
  documented: COMPONENTS.filter((c) => c.status === 'documented').length,
  partial: COMPONENTS.filter((c) => c.status === 'partial').length,
  gap: COMPONENTS.filter((c) => c.status === 'gap').length,
  total: COMPONENTS.length,
};

function StatusBadge({ status }: { status: Status }) {
  const map = {
    documented: { label: 'Documentado', cls: 'border-accent text-accent' },
    partial: { label: 'Parcial', cls: 'border-line text-fg-2' },
    gap: { label: 'Pendiente', cls: 'border-line-2 text-muted' },
  } as const;
  const m = map[status];
  return (
    <span className={`inline-flex items-center gap-2 rounded-sm border ${m.cls} px-2 py-0.5 text-[11px] font-medium`}>
      {m.label}
    </span>
  );
}

export function ComponentsPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Components"
        title="Catálogo de componentes"
        lead="Inventario completo de los componentes que cualquier superficie Deptartify puede necesitar. Cada entrada incluye su estado de documentación."
      />

      <Section title="Resumen">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface px-5 py-4">
            <p className="eyebrow">Total</p>
            <p className="display-2 mt-2">{SUMMARY.total}</p>
          </div>
          <div className="surface px-5 py-4">
            <p className="eyebrow">Documentados</p>
            <p className="display-2 mt-2 text-accent">{SUMMARY.documented}</p>
          </div>
          <div className="surface px-5 py-4">
            <p className="eyebrow">Parciales</p>
            <p className="display-2 mt-2 text-fg-2">{SUMMARY.partial}</p>
          </div>
          <div className="surface px-5 py-4">
            <p className="eyebrow">Pendientes</p>
            <p className="display-2 mt-2 text-muted">{SUMMARY.gap}</p>
          </div>
        </div>
        <Callout tone="rule" title="Regla de oro">
          <p>
            Antes de crear un componente nuevo en cualquier repositorio de Deptartify,
            este catálogo debe marcarlo como Documentado. Si es Pendiente, primero se
            documenta aquí, después se implementa en destino.
          </p>
        </Callout>
      </Section>

      <Section title="Anatomía de la documentación">
        <p>
          Cada componente debe documentarse con la misma estructura canónica. Esto
          garantiza que la información sea comparable entre componentes y reusable
          entre productos.
        </p>
        <BulletList
          items={[
            'Descripción — qué es y para qué sirve.',
            'Cuándo usarlo — contexto correcto.',
            'Cuándo NO usarlo — antipatrones.',
            'Variantes — formas válidas.',
            'Estados — default, hover, focus, disabled, loading, error.',
            'Ejemplo — código o render real.',
            'Buenas prácticas — reglas operativas.',
            'Malas prácticas — errores comunes.',
            'Accesibilidad — focus, contraste, ARIA.',
          ]}
        />
      </Section>

      <Section title="Inventario">
        <Table
          rows={[
            ['Estado', 'Significado'],
            [
              'Documentado',
              'Tiene página propia en este DNA con todos los puntos de la anatomía cubiertos.',
            ],
            [
              'Parcial',
              'Existe en algún repo Deptartify o tiene ejemplo suelto, pero falta página dedicada o cobertura completa.',
            ],
            [
              'Pendiente',
              'No está implementado en ningún repo Deptartify todavía. Debe documentarse aquí antes de adoptarlo.',
            ],
          ]}
        />
      </Section>

      <Section title="Componentes (catálogo completo)">
        <div className="surface overflow-hidden mt-2">
          <table className="w-full text-sm">
            <thead className="border-b border-line-2">
              <tr>
                <th className="text-left py-3 px-4 font-medium muted">Componente</th>
                <th className="text-left py-3 px-4 font-medium muted">Estado</th>
                <th className="text-left py-3 px-4 font-medium muted hidden md:table-cell">Notas</th>
              </tr>
            </thead>
            <tbody>
              {COMPONENTS.map((c) => (
                <tr key={c.name} className="border-b border-line-2 last:border-0">
                  <td className="py-3 px-4 align-top">
                    <p className="font-medium text-fg">{c.name}</p>
                    {c.page && (
                      <a
                        href={c.page}
                        className="text-xs text-accent hover:opacity-80 transition"
                      >
                        Ver página →
                      </a>
                    )}
                  </td>
                  <td className="py-3 px-4 align-top">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="py-3 px-4 align-top text-fg-3 text-xs hidden md:table-cell">
                    {c.doc ?? c.notes ?? '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Pager prev={{ to: '/design-system/feedback', label: 'Feedback' }} />
    </>
  );
}
