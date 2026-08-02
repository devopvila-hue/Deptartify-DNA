import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Token, BulletList } from '../components/Prose';

export function NavigationPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Navigation"
        title="Navigation"
        lead="Header pegado al borde superior. Sidebar en desktop. Menú móvil que no es una réplica comprimida."
      />

      <Section title="Header">
        <p>
          Sticky. Translúcido con backdrop blur. Logo a la izquierda. Navegación primaria en
          centro. CTA principal a la derecha. Botón de menú en móvil. Altura fija: 64 px.
        </p>
      </Section>

      <Section title="Sidebar">
        <BulletList
          items={[
            'Solo en desktop (md: ≥ 768 px).',
            'Agrupada por secciones (Brand, Design system, Voice, Product, Company).',
            'Resaltado de sección activa con borde izquierdo en accent.',
            'Anchor persistente al hacer scroll (sticky top-24).',
          ]}
        />
      </Section>

      <Section title="Menú móvil">
        <BulletList
          items={[
            'Drawer vertical que ocupa todo el ancho.',
            'Lista de secciones con eyebrow + entries.',
            'Cierre con la X o tocando fuera.',
            'No es una réplica comprimida: muestra los grupos completos.',
          ]}
        />
      </Section>

      <Section title="Breadcrumbs">
        <p>
          Se muestran en páginas hijas (ej. <code className="font-mono text-sm">/brand/logo</code>)
          como una línea con separador <code className="font-mono text-sm">/</code>. Indican
          la sección padre.
        </p>
      </Section>

      <Section title="Tokens">
        <div className="surface-2 px-6 py-4">
          <Token name="header-height" value="64px" />
          <Token name="sidebar-width" value="260px" />
          <Token name="header-blur" value="12px" />
          <Token name="active-border" value="2px solid --color-accent" />
        </div>
      </Section>
    </>
  );
}