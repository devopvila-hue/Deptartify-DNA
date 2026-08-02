import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, BulletList } from '../components/Prose';
import { Pager } from '../components/Pager';

export function BrandPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Brand"
        title="Sistema de marca"
        lead="Deptartify tiene una sola identidad visual. Esta sección la documenta cerrada. No se interpreta, no se moderniza, no se sustituye."
      />

      <Section title="Principios">
        <BulletList
          items={[
            'Negro como color dominante. El acento se usa con moderación.',
            'Una única familia tipográfica, una única familia de iconos.',
            'Mucho aire. Mucho espacio. Poca decoración.',
            'Lo mismo en cada pantalla, en cada idioma, en cada canal.',
          ]}
        />
      </Section>

      <Section title="Capítulos">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
          {[
            { to: '/brand/logo', t: 'Logo', d: 'Variantes y zona de seguridad.' },
            { to: '/brand/colors', t: 'Colors', d: 'Paleta cerrada y tokens.' },
            { to: '/brand/typography', t: 'Typography', d: 'Familia, jerarquía, escala.' },
            { to: '/brand/iconography', t: 'Iconography', d: 'Una sola familia visual.' },
            { to: '/brand/imagery', t: 'Imagery', d: 'Fotografía, ilustración, fondos.' },
            { to: '/brand/motion', t: 'Motion', d: 'Duración, easing, reduced motion.' },
            { to: '/brand/premium-glass', t: 'Premium Glass', d: 'Lenguaje visual enterprise. 90/10.' },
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

      <Pager next={{ to: '/design-system', label: 'Design system' }} />
    </>
  );
}