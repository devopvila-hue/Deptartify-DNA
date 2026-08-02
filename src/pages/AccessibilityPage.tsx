import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList } from '../components/Prose';

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  rules: string[];
}

const CATEGORIES: ChecklistItem[] = [
  {
    id: 'contrast',
    title: 'Contraste',
    description: 'Todo texto y elemento interactivo debe superar el umbral WCAG AA.',
    rules: [
      'Texto principal fg (#FFFFFF) sobre bg (#000000): ratio 21:1.',
      'Texto muted (#BDBDBD) sobre bg: ratio 11:1.',
      'Accent (#CCFF00) sobre bg: ratio 17:1 — usar siempre con texto accent-ink (#000000).',
      'Estados disabled a opacity 0.5: NO cumple contraste mínimo, pero WCAG exime al disabled.',
    ],
  },
  {
    id: 'focus',
    title: 'Focus',
    description: 'Indicador de foco siempre visible y distinguible.',
    rules: [
      'focus-visible con outline 2px solid var(--color-accent) y offset 2px.',
      'Nunca outline:none sin reemplazo.',
      'Inputs ganan border fg en focus (no solo el outline).',
      'Botones mantienen el outline y opcionalmente un cambio de fondo.',
    ],
  },
  {
    id: 'keyboard',
    title: 'Keyboard',
    description: 'Toda interacción accesible por teclado, sin excepciones.',
    rules: [
      'Tab navega en orden DOM lógico.',
      'Enter y Space disparan el elemento con foco.',
      'Escape cierra modales, drawers y dropdowns.',
      'Cmd/Ctrl+K abre la command palette.',
      'Arrow keys navegan listas, menús y tabs.',
    ],
  },
  {
    id: 'aria',
    title: 'ARIA',
    description: 'Roles y atributos para lectores de pantalla.',
    rules: [
      'aria-label en icon buttons sin texto visible.',
      'aria-current="page" en el link activo del sidebar.',
      'aria-live="polite" en regiones de notificación (toasts).',
      'aria-hidden="true" en decoraciones puramente visuales (iconos junto a texto).',
      'role="dialog" + aria-modal="true" en modales.',
    ],
  },
  {
    id: 'reduced-motion',
    title: 'Reduced motion',
    description: 'Respeta prefers-reduced-motion sin verificación manual.',
    rules: [
      'CSS global reduce animation-duration y transition-duration a 0.01ms.',
      'Componentes con framer-motion usan la prop useReducedMotion.',
      'No se añade lógica condicional por componente: el CSS lo hace.',
    ],
  },
  {
    id: 'headings',
    title: 'Headings',
    description: 'Jerarquía de encabezados coherente y semántica.',
    rules: [
      'Una sola h1 por página.',
      'h2 por sección, h3 por subsección. Nunca saltar niveles.',
      'Encabezados describen el contenido, no la apariencia.',
      'PageHeader genera la h1. Section genera la h2.',
    ],
  },
  {
    id: 'forms',
    title: 'Forms',
    description: 'Labels, errores e instrucciones siempre accesibles.',
    rules: [
      'Label asociado al input vía htmlFor o wrapping.',
      'Errores con aria-invalid + aria-describedby apuntando al mensaje.',
      'Texto de ayuda enlazado por aria-describedby.',
      'Required marcado con aria-required y con texto visible ("requerido" o asterisco con leyenda).',
      'Botón de submit deshabilitado solo si hay un motivo explícito, no por defecto.',
    ],
  },
  {
    id: 'tab-order',
    title: 'Tab order',
    description: 'El orden de tabulación refleja el flujo visual y lógico.',
    rules: [
      'DOM order = visual order. Sin tabindex positivos.',
      'Elementos decorativos quedan fuera del tab order (tabindex="-1" o sin tabindex).',
      'Skip-to-content como primer foco en cada página con sidebar.',
      'Trampas de foco en modales y drawers (focus vuelve al disparador al cerrar).',
    ],
  },
];

export function AccessibilityPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Accessibility"
        title="Accesibilidad"
        lead="La accesibilidad no es una capa adicional, es parte del contrato visual. Cada componente que sale de Deptartify-DNA la cumple por defecto."
      />

      <Section title="Compromiso">
        <p>
          Deptartify apunta a WCAG 2.1 nivel AA. Esto es un suelo, no un techo. Donde
          un patrón pueda ir más lejos (nivel AAA, prácticas extendidas) se documenta
          como recomendación.
        </p>
        <Callout tone="rule" title="Regla">
          <p>
            Cualquier componente nuevo debe superar esta checklist antes de pasar a
            estado Documentado en el catálogo. Si falla, vuelve a Parcial o Pendiente.
          </p>
        </Callout>
      </Section>

      {CATEGORIES.map((cat) => (
        <Section key={cat.id} id={cat.id} title={cat.title}>
          <div className="surface-2 px-6 py-5">
            <p className="text-fg-3">{cat.description}</p>
            <div className="mt-4">
              <p className="eyebrow">Reglas</p>
              <BulletList items={cat.rules} />
            </div>
          </div>
        </Section>
      ))}

      <Section title="Auditoría rápida">
        <p>Antes de marcar un componente como Documentado, verificar:</p>
        <BulletList
          items={[
            'Funciona solo con teclado desde la primera pulsación hasta la última.',
            'Lector de pantalla anuncia el propósito y estado actual.',
            'Foco siempre visible (incluso en background oscuro).',
            'Contraste supera AA en todos los estados.',
            'Sin animaciones que se disparen en bucle.',
          ]}
        />
      </Section>
    </>
  );
}
