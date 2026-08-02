import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Swatch, Callout, Token } from '../components/Prose';

const NEUTRALS = [
  { name: 'Black', hex: '#000000', role: 'Fondo principal' },
  { name: 'Surface', hex: '#0A0A0A', role: 'Superficie elevada' },
  { name: 'Surface 2', hex: '#141414', role: 'Tarjetas y módulos' },
  { name: 'Line 2', hex: '#1F1F1F', role: 'Bordes sutiles' },
  { name: 'Line', hex: '#404040', role: 'Bordes visibles' },
  { name: 'Muted 2', hex: '#808080', role: 'Texto auxiliar' },
  { name: 'Muted', hex: '#BDBDBD', role: 'Texto secundario' },
  { name: 'Fg 4', hex: '#E5E5E5', role: 'Texto casi principal' },
  { name: 'Fg 3', hex: '#F2F2F2', role: 'Texto principal claro' },
  { name: 'Fg 2', hex: '#F8F8F8', role: 'Texto muy claro' },
  { name: 'White', hex: '#FFFFFF', role: 'Texto brillante' },
];

export function ColorsPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Brand · Colors"
        title="Color"
        lead="Una paleta cerrada. Negro como dominante. Un único acento. Cero colores corporativos adicionales."
      />

      <Section title="Acento (el único)">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
          <Swatch name="Accent" hex="#CCFF00" role="Único color de acento. CTA, enlaces activos, indicadores, focus, badges destacados." ink="black" />
          <Swatch name="Accent Ink" hex="#000000" role="Tinta del acento. Siempre sobre el acento, jamás como fondo." ink="white" />
        </div>
        <Callout tone="rule" title="Regla">
          <p>
            El acento se usa con moderación. Su presencia refuerza su significado. Si todo
            es acento, nada lo es.
          </p>
        </Callout>
      </Section>

      <Section title="Neutros (únicos permitidos)">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-2">
          {NEUTRALS.map((c) => (
            <Swatch key={c.hex} name={c.name} hex={c.hex} role={c.role} ink={['#000000', '#0A0A0A', '#141414', '#1F1F1F', '#404040'].includes(c.hex) ? 'white' : 'black'} />
          ))}
        </div>
      </Section>

      <Section title="Tokens CSS / Tailwind">
        <div className="surface-2 px-6 py-4">
          <Token name="--color-bg" value="#000000" />
          <Token name="--color-fg" value="#FFFFFF" />
          <Token name="--color-fg-3" value="#F2F2F2" />
          <Token name="--color-muted" value="#BDBDBD" />
          <Token name="--color-muted-2" value="#808080" />
          <Token name="--color-line" value="#404040" />
          <Token name="--color-line-2" value="#1F1F1F" />
          <Token name="--color-surface" value="#0A0A0A" />
          <Token name="--color-surface-2" value="#141414" />
          <Token name="--color-accent" value="#CCFF00" />
        </div>
      </Section>

      <Section title="Contraste">
        <p>
          La combinación principal es <strong>negro + acento (#CCFF00)</strong>. Cumple WCAG
          AAA para texto grande. Para texto pequeño se prefiere blanco sobre negro o un
          neutro claro sobre negro. Nunca se invierte el contraste del acento.
        </p>
      </Section>

      <Section title="Prohibido">
        <Callout tone="warn" title="Lo que no entra en Deptartify">
          <p>
            Azul corporativo, naranja, rojo, verde alternativo, púrpura, turquesa, amarillo,
            gradientes de color, arcoíris o cualquier otro color de acento. No se modifica
            la saturación, luminosidad ni matiz de <strong>#CCFF00</strong>.
          </p>
        </Callout>
      </Section>
    </>
  );
}