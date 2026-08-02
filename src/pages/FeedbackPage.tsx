import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList } from '../components/Prose';

export function FeedbackPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Design system · Feedback"
        title="Feedback"
        lead="Estados vacíos, loading, error. Cada momento en el que el sistema no sabe, se lo dice al usuario con claridad."
      />

      <Section title="Estado vacío">
        <div className="surface p-12 text-center">
          <p className="eyebrow">Sin conversaciones</p>
          <p className="mt-3 font-medium text-fg">Aún no hay conversaciones</p>
          <p className="mt-2 text-sm muted max-w-md mx-auto">
            Inicia una conversación con el Director Ejecutivo. Él delega al departamento
            correcto automáticamente.
          </p>
          <button className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-black focus-ring">
            Iniciar conversación
          </button>
        </div>
      </Section>

      <Section title="Estado de carga">
        <div className="surface p-12 text-center">
          <p className="inline-block h-5 w-5 rounded-full border-2 border-line border-t-accent animate-spin" />
          <p className="mt-3 text-sm muted">Cargando departamentos…</p>
        </div>
      </Section>

      <Section title="Estado de error">
        <div className="surface p-12 text-center">
          <p className="eyebrow">Error</p>
          <p className="mt-3 font-medium text-fg">No se pudo cargar la sala ejecutiva</p>
          <p className="mt-2 text-sm muted max-w-md mx-auto">
            Vuelve a intentarlo. Si persiste, contacta al equipo de operaciones.
          </p>
          <button className="mt-6 inline-flex items-center gap-2 rounded-md border border-line bg-surface px-4 py-2 text-sm font-semibold text-fg focus-ring">
            Reintentar
          </button>
        </div>
      </Section>

      <Section title="Notificaciones (toast)">
        <div className="surface p-4 flex items-start gap-3 max-w-md">
          <span className="mt-0.5 inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-fg">Suscripción confirmada</p>
            <p className="text-xs muted mt-0.5">Recibirás el resumen semanal cada lunes.</p>
          </div>
        </div>
      </Section>

      <Section title="Cuándo usarlo">
        <BulletList
          items={[
            'Empty state cuando una sección no tiene datos.',
            'Loading cuando el fetch está en curso.',
            'Error cuando algo falló y el usuario puede actuar.',
            'Toast cuando una acción puntual se completa o falla.',
          ]}
        />
      </Section>

      <Section title="Cuándo NO usarlo">
        <BulletList
          items={[
            'Empty state con solo icono y sin copy — confunde.',
            'Spinner que nunca termina sin mensaje.',
            'Toast para errores críticos — usa página de error dedicada.',
            'Toast con CTA compleja — usa modal.',
          ]}
        />
      </Section>

      <Section title="Buenas prácticas">
        <BulletList
          items={[
            'Empty state: siempre incluye un CTA siguiente.',
            'Loading: spinner visible + texto corto.',
            'Error: copy accionable + botón reintentar cuando aplique.',
            'Toast: cierre automático en 4–5s, sin acción obligatoria.',
          ]}
        />
      </Section>

      <Section title="Malas prácticas">
        <Callout tone="warn" title="Evitar">
          <BulletList
            items={[
              'Mostrar empty state sin verificar que los datos cargaron.',
              'Spinner que gira eternamente sin texto contextual.',
              'Toast que aparece varias veces por la misma acción.',
              'Mensajes de error que no dicen qué hacer.',
            ]}
          />
        </Callout>
      </Section>
    </>
  );
}