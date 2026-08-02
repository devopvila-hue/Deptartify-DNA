import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout } from '../components/Prose';

export function TypographyPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Brand · Typography"
        title="Tipografía"
        lead="Una única familia tipográfica. Inter, en sus pesos 300 a 800. Cero sustituciones."
      />

      <Section title="Familia">
        <div className="surface px-8 py-12">
          <p className="font-light text-[64px] leading-[1.05] tracking-tight">Inter</p>
          <p className="text-sm muted mt-4">
            Inter — open source, optimizada para interfaces. Es la única familia de la marca.
          </p>
        </div>
      </Section>

      <Section title="Pesos y usos">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
          {[
            { w: 300, label: 'Light · 300', use: 'Texto secundario, captions largas.' },
            { w: 400, label: 'Regular · 400', use: 'Cuerpo, descripciones.' },
            { w: 500, label: 'Medium · 500', use: 'Énfasis dentro de cuerpo.' },
            { w: 600, label: 'Semibold · 600', use: 'Subtítulos, botones, navegación.' },
            { w: 700, label: 'Bold · 700', use: 'Títulos principales.' },
            { w: 800, label: 'Extrabold · 800', use: 'Hero, impacto puntual.' },
          ].map((p) => (
            <div key={p.w} className="surface-2 px-5 py-4">
              <p className="font-semibold text-fg" style={{ fontWeight: p.w }}>
                {p.label}
              </p>
              <p className="text-sm muted mt-1">{p.use}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Escala">
        <div className="space-y-5 mt-2">
          <div>
            <p className="eyebrow mb-2">Display 1 · clamp(2.75rem, 6vw, 5rem)</p>
            <p className="text-[clamp(2.75rem,6vw,5rem)] leading-[1.02] tracking-[-0.03em] font-bold">Deptartify DNA</p>
          </div>
          <div>
            <p className="eyebrow mb-2">Display 2 · clamp(2rem, 4vw, 3rem)</p>
            <p className="text-[clamp(2rem,4vw,3rem)] leading-[1.05] tracking-[-0.025em] font-bold">Deptartify DNA</p>
          </div>
          <div>
            <p className="eyebrow mb-2">H1 · clamp(1.75rem, 3vw, 2.25rem)</p>
            <p className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em] font-semibold">Deptartify DNA</p>
          </div>
          <div>
            <p className="eyebrow mb-2">H2 · 1.5rem</p>
            <p className="text-2xl font-semibold tracking-[-0.015em]">Deptartify DNA</p>
          </div>
          <div>
            <p className="eyebrow mb-2">H3 · 1.125rem</p>
            <p className="text-lg font-semibold tracking-[-0.01em]">Deptartify DNA</p>
          </div>
          <div>
            <p className="eyebrow mb-2">Cuerpo · 1rem · 1.55 line-height</p>
            <p className="text-base leading-[1.55] text-fg-3">
              Deptartify es una plataforma operativa para empresas. El texto se lee con
              suficiente aire, suficiente jerarquía, suficiente calma.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Responsive">
        <p>
          Toda escala usa <code className="font-mono text-sm">clamp()</code> para escalar
          fluid entre los breakpoints documentados (375 / 768 / 1024 / 1440 px). No se usan
          media queries para el tamaño del texto.
        </p>
      </Section>

      <Section title="Prohibido">
        <Callout tone="warn" title="No entran">
          <p>Poppins, Montserrat, Roboto, Lato, Open Sans ni ninguna otra familia "bonita". Si ves una, no es Deptartify.</p>
        </Callout>
      </Section>
    </>
  );
}