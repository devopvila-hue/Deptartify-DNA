import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Token, Callout, BulletList } from '../components/Prose';

export function FormsPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Forms"
        title="Forms"
        lead="Inputs, selects, switches, checkboxes. Un solo lenguaje visual. Mismo padding, mismo borde, mismo label."
      />

      <Section title="Inputs">
        <div className="surface p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="block">
            <span className="block text-sm font-medium text-fg mb-2">Email</span>
            <input
              type="email"
              defaultValue="ops@deptartify.com"
              className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-fg placeholder:text-muted-2 focus:border-fg focus:outline-none focus-ring"
            />
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-fg mb-2">Empresa</span>
            <input
              type="text"
              placeholder="Nombre de la empresa"
              className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-fg placeholder:text-muted-2 focus:border-fg focus:outline-none focus-ring"
            />
          </label>
          <label className="block md:col-span-2">
            <span className="block text-sm font-medium text-fg mb-2">Descripción</span>
            <textarea
              rows={3}
              placeholder="Describe brevemente tu organización"
              className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-fg placeholder:text-muted-2 focus:border-fg focus:outline-none focus-ring"
            />
          </label>
        </div>
      </Section>

      <Section title="Select">
        <div className="surface p-8">
          <label className="block max-w-md">
            <span className="block text-sm font-medium text-fg mb-2">Departamento principal</span>
            <select className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-fg focus:border-fg focus:outline-none focus-ring">
              <option>Marketing</option>
              <option>Ventas</option>
              <option>Operaciones</option>
              <option>Finanzas</option>
            </select>
          </label>
        </div>
      </Section>

      <Section title="Switch y checkbox">
        <div className="surface p-8 flex flex-wrap gap-8">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 rounded-sm border-line bg-surface text-accent focus-ring"
            />
            <span className="text-sm">Recibir resumen semanal</span>
          </label>
          <label className="flex items-center gap-3">
            <span className="text-sm">Notificaciones activas</span>
            <span className="relative inline-flex h-6 w-11 items-center rounded-full bg-accent">
              <span className="inline-block h-5 w-5 translate-x-5 rounded-full bg-bg shadow-soft" />
            </span>
          </label>
        </div>
      </Section>

      <Section title="Estados">
        <div className="surface p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="block">
            <span className="block text-sm font-medium text-fg mb-2">Default</span>
            <input className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-fg placeholder:text-muted-2 focus:border-fg focus:outline-none focus-ring" placeholder="Escribe…" />
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-fg mb-2">Error</span>
            <input
              defaultValue="valor incorrecto"
              aria-invalid="true"
              className="w-full rounded-md border border-danger bg-surface px-3 py-2 text-sm text-fg focus:outline-none focus-ring"
            />
            <p className="mt-1.5 text-xs text-danger">Este email ya está registrado.</p>
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-muted mb-2">Disabled</span>
            <input disabled defaultValue="No editable" className="w-full rounded-md border border-line-2 bg-surface px-3 py-2 text-sm text-muted cursor-not-allowed" />
          </label>
        </div>
      </Section>

      <Section title="Tokens">
        <div className="surface-2 px-6 py-4">
          <Token name="input-border" value="--color-line" />
          <Token name="input-bg" value="--color-surface" />
          <Token name="input-radius" value="--radius-md" />
          <Token name="input-padding-x" value="12px" />
          <Token name="input-padding-y" value="8px" />
        </div>
      </Section>

      <Section title="Cuándo usarlo">
        <BulletList
          items={[
            'Recoger datos del usuario en cualquier vista autenticada.',
            'Configuración, onboarding, búsqueda, filtros, mensajes.',
          ]}
        />
      </Section>

      <Section title="Cuándo NO usarlo">
        <BulletList
          items={[
            'Para acciones únicas — usa Button.',
            'Para selección exclusiva >7 opciones — usa Select o List.',
            'Para confirmar binario — usa Switch (estado persistente) o Checkbox (evento puntual).',
          ]}
        />
      </Section>

      <Section title="Buenas prácticas">
        <BulletList
          items={[
            'Label siempre visible (no solo placeholder).',
            'Helper text para instrucciones, no para errores.',
            'Error text reemplaza al helper en estado de error.',
            'Required marcado con texto visible, no solo con atributo HTML.',
            'Validar al blur o al submit, no en cada keystroke.',
          ]}
        />
      </Section>

      <Section title="Malas prácticas">
        <Callout tone="warn" title="Evitar">
          <BulletList
            items={[
              'Placeholder como label (desaparece al escribir y rompe a11y).',
              'Errores que solo aparecen como color rojo sin texto.',
              'Inputs sin label accesible (placeholder no cuenta).',
              'Required sin indicación visual.',
            ]}
          />
        </Callout>
      </Section>

      <Section title="Accesibilidad">
        <BulletList
          items={[
            'Label asociado al input con htmlFor o wrapping.',
            'Error con aria-invalid y aria-describedby apuntando al mensaje.',
            'Helper text con aria-describedby.',
            'Required con aria-required y texto visible.',
            'Focus ring 2px accent siempre visible.',
          ]}
        />
      </Section>
    </>
  );
}