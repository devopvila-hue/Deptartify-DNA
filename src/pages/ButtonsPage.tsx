import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Token, Callout, BulletList } from '../components/Prose';

export function ButtonsPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Buttons"
        title="Buttons"
        lead="Una sola familia. Jerarquía clara. Foco visible. Sin animaciones decorativas."
      />

      <Section title="Descripción">
        <p>
          El botón es la unidad de acción. Confirma una intención del usuario, dispara un
          cambio de estado y devuelve feedback inmediato. Existe en una sola familia
          visual con tres pesos de jerarquía.
        </p>
      </Section>

      <Section title="Cuándo usarlo">
        <BulletList
          items={[
            'Una acción principal clara y única por pantalla.',
            'Confirmar o cancelar un flujo modal.',
            'Guardar un formulario o un cambio explícito.',
          ]}
        />
      </Section>

      <Section title="Cuándo NO usarlo">
        <BulletList
          items={[
            'Para navegación — usa Link, no Button.',
            'Para seleccionar entre opciones — usa Tabla, List o Card interactiva.',
            'Para abrir un menú contextual — usa Dropdown (cuando exista en DNA).',
          ]}
        />
      </Section>

      <Section title="Jerarquía">
        <div className="surface p-8 flex flex-wrap items-center gap-4">
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black hover:opacity-90 focus-ring">
            Acción principal
          </button>
          <button className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 focus-ring">
            Acción secundaria
          </button>
          <button className="inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium text-fg-3 hover:text-fg focus-ring">
            Acción terciaria
          </button>
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black opacity-50 cursor-not-allowed" disabled>
            Deshabilitado
          </button>
        </div>
      </Section>

      <Section title="Tamaños">
        <div className="surface p-8 flex flex-wrap items-center gap-4">
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-black focus-ring">sm</button>
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-black focus-ring">md</button>
          <button className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black focus-ring">lg</button>
        </div>
      </Section>

      <Section title="Estados">
        <BulletList
          items={[
            'Default — el color normal de la jerarquía.',
            'Hover — primary a opacity 0.9; secondary a surface-2; tertiary a fg.',
            'Focus — outline 2px accent con offset 2px.',
            'Disabled — opacity 0.5, cursor not-allowed, sin transición.',
            'Loading — spinner reemplaza el icono; texto se mantiene; aria-busy=true.',
          ]}
        />
      </Section>

      <Section title="Variantes">
        <BulletList
          items={[
            'Primary — bg accent + ink black.',
            'Secondary — border line + bg surface.',
            'Tertiary — sin fondo, solo texto.',
            'Danger — bg con tono rose (reservado para acciones destructivas; documentar en V1.1).',
            'Icon Button — solo icono, aria-label obligatorio.',
          ]}
        />
      </Section>

      <Section title="Tokens">
        <div className="surface-2 px-6 py-4">
          <Token name="border-radius" value="10px (--radius-md)" />
          <Token name="padding-x" value="20px (md) · 12px (sm) · 16px (lg)" />
          <Token name="padding-y" value="12px (md) · 6px (sm) · 8px (lg)" />
          <Token name="font-weight" value="600 (semibold)" />
          <Token name="primary-bg" value="#CCFF00" />
          <Token name="primary-ink" value="#000000" />
          <Token name="focus-outline" value="2px solid #CCFF00, offset 2px" />
        </div>
      </Section>

      <Section title="Buenas prácticas">
        <BulletList
          items={[
            'Un solo botón primario por vista (relleno accent).',
            'Los botones secundarios tienen borde y fondo surface.',
            'Los terciarios son texto sin fondo.',
            'El verbo en imperativo: "Guardar", no "Guardando" (loading usa aria-busy).',
            'Disabled solo si hay un motivo explícito (sin nombre, sin permisos, sin conexión).',
          ]}
        />
      </Section>

      <Section title="Malas prácticas">
        <Callout tone="warn" title="Evitar">
          <BulletList
            items={[
              'Dos botones primarios compitiendo por la atención.',
              'Color rojo para acciones no destructivas.',
              'Botón sin texto (solo icono) sin aria-label.',
              'Cambiar el texto del botón después de hacer click sin feedback visual.',
            ]}
          />
        </Callout>
      </Section>

      <Section title="Ejemplo">
        <p>Estructura mínima recomendada:</p>
        <pre className="surface-2 px-4 py-3 mt-2 overflow-x-auto"><code className="font-mono text-xs text-fg-2">{`<button
  type="button"
  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black hover:opacity-90 focus-ring"
  aria-busy={loading}
>
  {loading ? <Spinner /> : <Icon />}
  {loading ? 'Guardando…' : 'Guardar cambios'}
</button>`}</code></pre>
      </Section>

      <Section title="Accesibilidad">
        <p>
          Foco visible siempre. Contraste mínimo WCAG AA. Botones desactivados mantienen
          el texto legible (no se baja la opacidad del texto). Los botones con icono llevan
          aria-label cuando el icono es lo único visible.
        </p>
        <Callout tone="note" title="Reducción de motion">
          <p>
            El cambio de opacity en hover no se anima bajo prefers-reduced-motion (es un
            cambio discreto). El scale del active sí se respeta automáticamente vía CSS.
          </p>
        </Callout>
      </Section>
    </>
  );
}
