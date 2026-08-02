import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList, Table } from '../components/Prose';

const HERO_RULES = [
  { id: 'title', t: 'Título', d: 'Una frase. Beneficio principal. Sin jerga. Sin superlativos vacíos.' },
  { id: 'subtitle', t: 'Subtítulo', d: 'Dos frases máximo. Expande el título, no lo repite.' },
  { id: 'primary-cta', t: 'CTA principal', d: 'Una acción imperativa. "Empieza ahora", "Ver demo", "Crear cuenta".' },
  { id: 'secondary-cta', t: 'CTA secundaria', d: 'Una acción secundaria de menor compromiso. "Saber más", "Ver tour".' },
  { id: 'mockup', t: 'Imagen o mockup', d: 'Producto real o mockup creíble. Cero ilustraciones genéricas de "personas sonriendo ante un laptop".' },
  { id: 'space', t: 'Espacio respirable', d: 'Padding vertical generoso (mínimo space-16). El hero debe sentirse amplio.' },
];

const CTA_RULES = [
  { id: 'primary', t: 'Primario', d: 'bg accent + ink black. Una sola vez por sección.' },
  { id: 'secondary', t: 'Secundario', d: 'border line + bg surface.' },
  { id: 'ghost', t: 'Ghost', d: 'Texto sin fondo. Para acciones terciarias.' },
  { id: 'danger', t: 'Danger', d: 'Reservado a acciones destructivas. Rara vez en una landing.' },
];

const SECTION_RULES = [
  { id: 'cards', t: 'Cards', d: 'surface + radius-lg + padding space-6. Sin glass. Sin sombras fuertes.' },
  { id: 'features', t: 'Features', d: 'Grid de 3 columnas desktop / 2 tablet / 1 mobile. eyebrow + título + descripción.' },
  { id: 'testimonials', t: 'Testimonials', d: 'Logo del cliente + cita + nombre + cargo. Sin avatares. Sin fotos de stock.' },
  { id: 'pricing', t: 'Pricing', d: 'Tabla comparativa clara. Plan recomendado destacado con border accent.' },
  { id: 'faq', t: 'FAQ', d: 'Accordion (cuando exista en DNA). Mientras tanto, lista de Q&A con espacio generoso.' },
  { id: 'footer', t: 'Footer', d: 'Surface-2 con 4 columnas: Producto / Empresa / Recursos / Legal + copyright.' },
];

const NAVBAR_RULES = [
  { id: 'sticky', t: 'Sticky', d: 'top-0, z-sticky (20). Translúcido con backdrop blur (Premium Glass permitido).' },
  { id: 'height', t: 'Altura', d: '64px desktop, 56px mobile.' },
  { id: 'logo', t: 'Logo', d: 'Izquierda. Tamaño 28px. Con wordmark en desktop, sin wordmark en mobile.' },
  { id: 'links', t: 'Links', d: 'Centro desktop. Drawer en mobile.' },
  { id: 'cta', t: 'CTA principal', d: 'Derecha. bg accent. Una sola.' },
  { id: 'hover', t: 'Hover', d: 'Texto fg-3 → fg. Transition 120ms ease-out.' },
  { id: 'active', t: 'Activo', d: 'border-bottom 1px accent en la sección activa.' },
];

const MOTION_RULES = [
  { id: 'what', t: 'Qué se anima', d: 'Hover en links y CTAs. Entrada del navbar (fade-in 200ms). Aparición de cards al entrar en viewport.' },
  { id: 'what-not', t: 'Qué nunca', d: 'Carruseles, sliders, parallax, scroll-jacking, animaciones al hacer scroll que distraigan.' },
  { id: 'durations', t: 'Duraciones', d: '120ms / 200ms / 320ms. Sin rebotes. Sin elasticidad. Sin overshoot.' },
];

const RESPONSIVE = [
  { id: 'desktop', t: 'Desktop', d: '≥ 1024px. Layout completo. Sidebar siempre visible.' },
  { id: 'tablet', t: 'Tablet', d: '768–1023px. Grids colapsan de 3 a 2 columnas. Navbar sin CTA secundaria.' },
  { id: 'mobile', t: 'Mobile', d: '< 768px. Single column. Drawer para navegación. CTAs apilados.' },
];

const SEO_RULES = [
  { id: 'h1', t: 'Jerarquía H1', d: 'Una sola H1 por página. H2 por sección. H3 por subsección. Sin saltos.' },
  { id: 'meta', t: 'Metadata', d: '<title> único por página. <meta name="description"> ≤ 160 caracteres.' },
  { id: 'og', t: 'OpenGraph', d: 'og:title, og:description, og:image (1200x630), og:type=website.' },
  { id: 'schema', t: 'Schema', d: 'JSON-LD Organization en todas las landings. Product schema si hay pricing.' },
];

const PERFORMANCE = [
  { id: 'lighthouse', t: 'Lighthouse', d: 'Performance ≥ 95. Accessibility ≥ 95. Best Practices ≥ 95. SEO ≥ 95.' },
  { id: 'lcp', t: 'LCP', d: '≤ 2.5s en 4G. Hero image preload. Font preload.' },
  { id: 'cls', t: 'CLS', d: '≤ 0.1. Reservar tamaño de imágenes y videos. Sin contenido inyectado tarde.' },
  { id: 'ttfb', t: 'TTFB', d: '≤ 600ms en CDN. Edge cache del HTML estático.' },
];

const CHECKLIST = [
  'Hero con título + subtítulo + CTA primaria + CTA secundaria + mockup.',
  'CTAs: máximo un primario por sección.',
  'Responsive: desktop, tablet, mobile sin overflow ni scroll horizontal.',
  'Premium Glass aplicado solo donde está permitido (top nav como mucho).',
  'Tokens: ningún valor arbitrario. Todo desde el DNA.',
  'Motion: 120/200/320ms. Sin rebotes. Sin animaciones distractoras.',
  'SEO: una H1, metadata completa, OpenGraph, Schema.',
  'Accesibilidad: focus visible, contraste AA, keyboard completo, alt en imágenes.',
  'Build limpio sin warnings. Typecheck sin errores.',
];

export function LandingGuidelinesPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Company · Landing Guidelines"
        title="Landing Guidelines"
        lead="Manual oficial para construir cualquier landing Deptartify. Una landing vende. No explica. No entretiene. No experimenta."
      />

      <Section title="Filosofía">
        <p>
          Una landing Deptartify existe para responder cuatro preguntas, en este
          orden y solo estas cuatro:
        </p>
        <BulletList
          items={[
            '¿Qué es? — Una frase.',
            '¿Qué problema resuelve? — Una sección de dolor / ganancia.',
            '¿Por qué confiar? — Logos de clientes + prueba social + métricas.',
            '¿Qué hago ahora? — CTA primaria visible en cada viewport.',
          ]}
        />
        <Callout tone="rule" title="Regla">
          <p>
            Si una sección no responde a ninguna de esas cuatro preguntas, se
            quita. La simplicidad no es una opción estética; es una decisión de
            conversión.
          </p>
        </Callout>
      </Section>

      <Section title="Anatomía obligatoria">
        <p>
          El orden oficial de una landing Deptartify. Cualquier reorden
          requiere aprobación explícita.
        </p>
        <ol className="space-y-2 mt-4">
          {[
            'Hero',
            'Proof (logos + métricas)',
            'Beneficios',
            'Cómo funciona',
            'Características',
            'Capturas / Demo',
            'FAQ',
            'CTA Final',
            'Footer',
          ].map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent text-xs font-medium text-accent">
                {i + 1}
              </span>
              <span className="text-fg-3 pt-1">{s}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Hero">
        <p>
          Primera vista. Primera decisión del usuario. Si el hero falla, todo
          falla. Por eso tiene reglas estrictas.
        </p>
        <Table rows={[['Elemento', 'Regla'], ...HERO_RULES.map((h) => [h.t, h.d])]} />
        <Callout tone="warn" title="Prohibido en el hero">
          <BulletList
            items={[
              'Carruseles — el usuario no espera. Decide en 3 segundos.',
              'Sliders automáticos — distraen y rompen la lectura.',
              'Fondos con vídeo o animaciones complejas — quitan peso al mensaje.',
              'Múltiples CTAs primarias — compiten y ninguna convierte.',
              'Stock photography genérica — destruye credibilidad.',
            ]}
          />
        </Callout>
      </Section>

      <Section title="Navbar">
        <Table rows={[['Elemento', 'Regla'], ...NAVBAR_RULES.map((n) => [n.t, n.d])]} />
        <p className="mt-4 text-sm muted">
          El navbar admite Premium Glass. Ver{' '}
          <a className="text-accent hover:opacity-80" href="/brand/premium-glass">Premium Glass</a>{' '}
          para las reglas exactas (blur 12-16px, opacity 70-80%, borde 1px sutil).
        </p>
      </Section>

      <Section title="CTAs">
        <Table rows={[['Tipo', 'Regla'], ...CTA_RULES.map((c) => [c.t, c.d])]} />
        <Callout tone="rule" title="Regla">
          <p>
            Máximo un CTA primario por sección. Si una sección tiene dos
            acciones compitiendo, ninguna gana.
          </p>
        </Callout>
      </Section>

      <Section title="Secciones">
        <Table rows={[['Sección', 'Regla'], ...SECTION_RULES.map((s) => [s.t, s.d])]} />
      </Section>

      <Section title="Motion">
        <Table rows={[['Categoría', 'Regla'], ...MOTION_RULES.map((m) => [m.t, m.d])]} />
        <p className="mt-4 text-sm muted">
          Para la base teórica completa, ver{' '}
          <a className="text-accent hover:opacity-80" href="/brand/motion">Motion</a>.
        </p>
      </Section>

      <Section title="Responsive">
        <Table rows={[['Breakpoint', 'Comportamiento'], ...RESPONSIVE.map((r) => [r.t, r.d])]} />
      </Section>

      <Section title="Glass">
        <p>
          Premium Glass se aplica exactamente como se documenta en{' '}
          <a className="text-accent hover:opacity-80" href="/brand/premium-glass">Premium Glass</a>.
          No se duplican reglas aquí. La regla 90/10 aplica: el navbar es la
          única superficie donde el glass está permitido en una landing.
        </p>
      </Section>

      <Section title="Accesibilidad">
        <BulletList
          items={[
            'Una H1 única. Jerarquía coherente.',
            'Contraste mínimo WCAG AA en todos los textos.',
            'Focus visible en todos los interactivos.',
            'Imágenes con alt descriptivo.',
            'Keyboard completo: Tab, Enter, Esc (modales), Arrow (menús).',
            'Reduced motion respetado globalmente.',
          ]}
        />
        <p className="mt-3 text-sm muted">
          Ver <a className="text-accent hover:opacity-80" href="/design-system/accessibility">Accessibility</a>{' '}
          para el checklist completo.
        </p>
      </Section>

      <Section title="SEO">
        <Table rows={[['Aspecto', 'Regla'], ...SEO_RULES.map((s) => [s.t, s.d])]} />
      </Section>

      <Section title="Performance">
        <Table rows={[['Métrica', 'Objetivo'], ...PERFORMANCE.map((p) => [p.t, p.d])]} />
      </Section>

      <Section title="Checklist final">
        <p>
          La landing se considera terminada solo si cumple todas estas
          condiciones:
        </p>
        <ul className="mt-4 space-y-2">
          {CHECKLIST.map((c) => (
            <li key={c} className="flex gap-3 text-sm text-fg-3">
              <span aria-hidden="true" className="mt-0.5 inline-block h-4 w-4 shrink-0 border border-line rounded-sm" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <Callout tone="rule" title="Cero excepciones">
          <p>
            Si una landing no cumple los 9 puntos del checklist, no se publica.
            Se corrige hasta cumplirlos.
          </p>
        </Callout>
      </Section>
    </>
  );
}
