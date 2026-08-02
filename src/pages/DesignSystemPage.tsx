import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, BulletList } from '../components/Prose';
import { Pager } from '../components/Pager';

export function DesignSystemPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system"
        title="Design system"
        lead="Componentes reutilizables. Mismos tokens, mismas reglas, mismo aire. Una sola fuente de verdad."
      />

      <Section title="Capítulos">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
          {[
            { to: '/design-system/buttons', t: 'Buttons', d: 'Jerarquía, estados, foco.' },
            { to: '/design-system/forms', t: 'Forms', d: 'Inputs, selects, switches.' },
            { to: '/design-system/cards', t: 'Cards', d: 'Superficies y composición.' },
            { to: '/design-system/navigation', t: 'Navigation', d: 'Header, sidebar, menú móvil.' },
            { to: '/design-system/feedback', t: 'Feedback', d: 'Estados vacíos, loading, error.' },
            { to: '/design-system/components', t: 'Catálogo de componentes', d: 'Inventario completo de los 50+ componentes.' },
            { to: '/design-system/tokens', t: 'Tokens', d: 'Spacing, radius, shadow, z-index, breakpoints.' },
            { to: '/design-system/layouts', t: 'Layouts', d: 'Diez layouts canónicos.' },
            { to: '/design-system/accessibility', t: 'Accessibility', d: 'Checklist WCAG 2.1 AA.' },
          ].map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="surface-2 px-5 py-4 hover:bg-surface transition focus-ring group"
            >
              <p className="font-medium text-fg group-hover:text-accent transition">{c.t}</p>
              <p className="text-sm muted mt-1">{c.d}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Principios">
        <BulletList
          items={[
            'Mismos radios en todas las superficies.',
            'Mismo lenguaje de bordes (1 px line-2).',
            'Estados explícitos: default, hover, focus, disabled, loading, error.',
            'Nada de glow, nada de gradiente decorativo, nada de sombra fuerte.',
          ]}
        />
      </Section>

      <Section title="Source of Truth">
        <p>
          Deptartify-DNA es la única referencia oficial del diseño. Antes de modificar
          cualquier producto Deptartify, se consulta este manual. Si un componente no
          existe, primero se documenta aquí, después se implementa en destino. Los
          tokens se importan, no se redefinen. Las decisiones visuales se toman aquí,
          no en cada producto.
        </p>
      </Section>

      <Pager
        prev={{ to: '/brand/motion', label: 'Motion' }}
        next={{ to: '/design-system/buttons', label: 'Buttons' }}
      />
    </>
  );
}