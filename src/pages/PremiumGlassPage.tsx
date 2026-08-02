import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList, Table, Token } from '../components/Prose';

const ALLOWED = [
  { ctx: 'Top navigation', d: 'Glass muy ligero. Blur 12-16px. Opacity 70-80%. Borde 1px sutil.' },
  { ctx: 'Sidebar flotante', d: 'Solo si es flotante. Sólida. No transparente. Separación discreta.' },
  { ctx: 'Dropdown', d: 'Glass elegante. Hover discreto.' },
  { ctx: 'Context menu', d: 'Glass.' },
  { ctx: 'Command palette', d: 'Glass. Uno de los elementos donde más aporta.' },
  { ctx: 'Modal', d: 'Glass muy ligero. Backdrop separado.' },
  { ctx: 'Drawer', d: 'Glass.' },
  { ctx: 'Popover', d: 'Glass.' },
  { ctx: 'Tooltip', d: 'Glass ligero.' },
  { ctx: 'KPI principales (Executive Room)', d: 'Solo métricas importantes. Nunca todas las tarjetas.' },
];

const FORBIDDEN = [
  'Forms · Inputs · Textarea',
  'Checkbox · Radio · Switch',
  'Tables · Data Grid',
  'Timeline',
  'Chat',
  'Corporate Memory',
  'Documentos',
  'Cards normales',
  'Settings',
  'Department Cards',
  'Listados',
  'Analytics',
];

const TOKENS = [
  { name: 'glass-background', value: 'rgba(10, 10, 10, 0.72)' },
  { name: 'glass-surface', value: 'rgba(20, 20, 20, 0.72)' },
  { name: 'glass-border', value: '1px solid rgba(255, 255, 255, 0.06)' },
  { name: 'glass-opacity', value: '0.72 (70-80%)' },
  { name: 'glass-blur', value: 'backdrop-filter: blur(14px)' },
  { name: 'glass-shadow', value: '0 12px 32px -16px rgba(0, 0, 0, 0.7)' },
  { name: 'glass-overlay', value: 'rgba(0, 0, 0, 0.6) backdrop' },
  { name: 'glass-hover', value: 'background → 0.78 opacity · transition 120ms ease-out' },
  { name: 'glass-focus', value: 'outline 2px solid var(--color-accent) · offset 2px' },
  { name: 'glass-active', value: 'transform scale(0.97) · transition 80ms ease-out' },
];

const PROHIBIDOS_VALORES = [
  { ctx: 'Padding/Margin arbitrarios', bad: 'padding: 17px', good: 'padding: var(--space-4)' },
  { ctx: 'Border-radius personalizado', bad: 'border-radius: 11px', good: 'border-radius: var(--radius-md)' },
  { ctx: 'Shadow personalizada', bad: 'box-shadow: 0 4px 16px rgba(...)', good: 'box-shadow: var(--shadow-card)' },
  { ctx: 'Color hex directo', bad: 'color: #E5E5E5', good: 'color: var(--color-fg-4)' },
  { ctx: 'Backdrop blur sin token', bad: 'backdrop-filter: blur(20px)', good: 'backdrop-filter: var(--glass-blur)' },
];

export function PremiumGlassPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Brand · Premium Glass"
        title="Premium Glass"
        lead="El lenguaje visual definitivo de Deptartify. Glass es una herramienta para separar capas, nunca un estilo para decorar. La interfaz es 90% superficie mate y 10% cristal."
      />

      <Section title="Filosofía">
        <p>
          Premium Glass existe para resolver un solo problema: cuando dos superficies
          conviven en la misma pantalla, el ojo necesita saber cuál está delante. El
          vidrio — aplicado con moderación extrema — resuelve esa pregunta sin gritar.
        </p>
        <p>
          Cualquier uso que no sea ese está mal. Premium Glass nunca decora. Nunca
          llama la atención. Si al eliminarlo la interfaz deja de entenderse, el
          diseño está mal construido: o las superficies no estaban bien jerarquizadas,
          o el espaciado no resolvía la separación.
        </p>
        <Callout tone="rule" title="Regla 90/10">
          <p>
            La interfaz debe ser 90% superficie mate y 10% Premium Glass. Nunca
            invertir ese equilibrio. Si una vista tiene más cristal que mate, se
            rehace.
          </p>
        </Callout>
      </Section>

      <Section title="Calidad de referencia">
        <p>
          La calidad de ejecución se inspira en la jerarquía, los acabados, la
          profundidad y el espaciado de:
        </p>
        <BulletList
          items={[
            'Linear — densidad, ritmo, micro-detalles.',
            'Vercel Dashboard — sobriedad, tipografía impecable.',
            'Stripe Dashboard — profundidad sin estridencia.',
            'Apple Liquid Glass — solo navegación (no el sistema completo).',
            'Raycast — command palette como elemento estrella.',
          ]}
        />
        <Callout tone="warn" title="No copiar">
          <p>
            Estas son referencias de calidad, no plantillas. No se replica ninguna
            interfaz. No se importa ningún componente de esos productos. Solo se
            observa el calibre y se traduce al lenguaje Deptartify.
          </p>
        </Callout>
      </Section>

      <Section title="Dónde se permite">
        <p>
          Solo en superficies flotantes, superpuestas o que necesitan destacar
          sobre un fondo mate. Cada uso debe estar justificado por una jerarquía
          que el matte no resuelve solo.
        </p>
        <Table
          rows={[
            ['Contexto', 'Reglas'],
            ...ALLOWED.map((a) => [a.ctx, a.d]),
          ]}
        />
      </Section>

      <Section title="Dónde está prohibido">
        <p>
          Premium Glass NO se usa en superficies planas, contenido denso o
          superficies que reciben interacción constante. Convertir todo en
          cristal destruye la jerarquía.
        </p>
        <div className="surface-2 px-6 py-5">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-2 text-sm text-fg-3">
            {FORBIDDEN.map((f) => (
              <li key={f} className="flex gap-2">
                <span aria-hidden="true" className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-rose shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <Callout tone="rule" title="Regla de oro">
          <p>
            Si dudas, no uses glass. El matte siempre gana por defecto. Solo
            después de diseñar la jerarquía en mate se decide qué superficies
            necesitan cristal para destacar.
          </p>
        </Callout>
      </Section>

      <Section title="Tokens oficiales">
        <p>
          Premium Glass se aplica exclusivamente mediante Design Tokens. Nunca se
          escriben valores arbitrarios en el código de producto.
        </p>
        <div className="surface-2 px-6 py-4">
          {TOKENS.map((t) => (
            <Token key={t.name} name={t.name} value={t.value} />
          ))}
        </div>
      </Section>

      <Section title="Valores prohibidos">
        <p>
          Ejemplos de lo que NUNCA debe aparecer en código de producto Deptartify.
          Si tu PR contiene alguno de estos patrones, se rechaza.
        </p>
        <Table
          rows={[
            ['Tipo', 'Prohibido', 'Correcto'],
            ...PROHIBIDOS_VALORES.map((p) => [p.ctx, p.bad, p.good]),
          ]}
        />
      </Section>

      <Section title="Bordes y sombras">
        <BulletList
          items={[
            'Bordes: muy finos (1px), muy discretos (rgba 0.04-0.08 alpha).',
            'Sombras: muy suaves, solo para separar niveles. Nunca decorativas.',
            'Nunca bordes brillantes, nunca neón, nunca glows.',
          ]}
        />
      </Section>

      <Section title="Motion">
        <p>
          Premium Glass respeta los tokens de motion ya establecidos:
        </p>
        <BulletList
          items={[
            'duration-fast: 120ms — cambios de estado.',
            'duration-base: 200ms — entrada de superficies.',
            'duration-slow: 320ms — drawers, modales.',
            'Sin rebotes, sin elasticidad, sin overshoot, sin efectos espectaculares.',
            'Reduced motion se respeta globalmente desde CSS.',
          ]}
        />
      </Section>

      <Section title="Implementación">
        <p>Plantilla mínima para una superficie con Premium Glass:</p>
        <pre className="surface-2 px-4 py-3 mt-2 overflow-x-auto"><code className="font-mono text-xs text-fg-2">{`/* En el CSS global del proyecto */
.glass-surface {
  background: var(--glass-background);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
}

.glass-surface:hover {
  background: rgba(10, 10, 10, 0.78);
  transition: background 120ms ease-out;
}`}</code></pre>
        <p className="mt-3 text-sm muted">
          Esta plantilla es de referencia. Cada producto Deptartify importa los
          tokens del DNA y compone a partir de ellos. La plantilla no es código
          que se copia; es la forma correcta de combinar los tokens.
        </p>
      </Section>

      <Section title="Errores comunes">
        <Callout tone="warn" title="Evitar">
          <BulletList
            items={[
              'Aplicar glass a toda la app por “queda moderno”.',
              'Glass con backdrop-blur mayor a 20px (se vuelve borroso y artificial).',
              'Glass con borde brillante (1px rgba 255,255,255,0.4 o superior).',
              'Glass sin superficie mate debajo (sin contraste de capas).',
              'Glass en superficies con scroll propio (rompe la sensación de capa).',
              'Glass en inputs, tablas o formularios (destruye densidad de información).',
            ]}
          />
        </Callout>
      </Section>
    </>
  );
}
