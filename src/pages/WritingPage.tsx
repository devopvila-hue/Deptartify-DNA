import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, Table } from '../components/Prose';

const RULES = [
  { id: 'short', t: 'Frases cortas', d: 'Una idea por frase. Una acción por botón. Un beneficio por titular.' },
  { id: 'active', t: 'Voz activa', d: '"Configura tu departamento" no "Tu departamento puede ser configurado".' },
  { id: 'you', t: 'Tú, no nosotros', d: 'Habla en segunda persona. "Tu empresa", no "el sistema".' },
  { id: 'case', t: 'Mayúsculas y puntuación', d: 'Sentence case en encabezados. Punto final en mensajes. Sin exclamaciones en producto. Sin emojis decorativos.' },
];

const BUTTONS = [
  { ctx: 'Acción primaria', good: 'Crear cuenta', bad: '¡Regístrate ya!' },
  { ctx: 'Acción destructiva', good: 'Eliminar cuenta', bad: 'Borrar definitivamente' },
  { ctx: 'Acción neutral', good: 'Cancelar', bad: 'No, gracias' },
  { ctx: 'Confirmación', good: 'Sí, eliminar', bad: 'OK' },
];

const ERRORS = [
  { ctx: 'Validación', good: 'Introduce un email válido.', bad: 'Email inválido (RFC 5322)' },
  { ctx: 'Red', good: 'No pudimos conectar. Revisa tu conexión.', bad: 'NetworkError: fetch failed' },
  { ctx: 'Servidor 500', good: 'No pudimos completar la acción. Vuelve a intentarlo.', bad: 'Error 500 Internal Server Error' },
  { ctx: 'Permisos', good: 'No tienes acceso a este recurso.', bad: '403 Forbidden' },
];

const SUCCESS = [
  { ctx: 'Cambio guardado', good: 'Cambios guardados.', bad: 'Tu información ha sido actualizada correctamente.' },
  { ctx: 'Cuenta creada', good: 'Cuenta creada. Te hemos enviado un correo.', bad: '¡Bienvenido a la plataforma!' },
  { ctx: 'Elemento eliminado', good: 'Conversación eliminada.', bad: 'Se ha procedido con la eliminación del elemento seleccionado.' },
];

const EMPTY = [
  { ctx: 'Sin datos', good: 'Aún no hay conversaciones. Inicia una para empezar.', bad: 'No se encontraron resultados en la base de datos.' },
  { ctx: 'Sin búsqueda', good: 'Busca un departamento por nombre.', bad: 'Input vacío' },
  { ctx: 'Sin permisos', good: 'Tu plan no incluye esta función. Habla con tu admin.', bad: 'Forbidden' },
];

const LOADING = [
  { ctx: 'Carga corta', good: 'Cargando conversaciones…', bad: 'Por favor espere, esto puede tardar unos segundos.' },
  { ctx: 'Procesando', good: 'Generando memoria corporativa…', bad: 'Procesando datos en segundo plano' },
  { ctx: 'Spinner solo', good: '(sin texto — solo el spinner)', bad: 'Cargando, cargando, cargando…' },
];

export function WritingPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Voice · Writing guide"
        title="Writing guide"
        lead="Cómo se escribe Deptartify. Reglas mínimas para que cada texto suene como la misma persona."
      />

      <Section title="Reglas base">
        <Table rows={[['Regla', 'Detalle'], ...RULES.map((r) => [r.t, r.d])]} />
      </Section>

      <Section title="Botones">
        <p>
          Texto del botón = la acción que ocurre. Sin pronombres, sin adverbios, sin signos
          de admiración. Verbo en imperativo.
        </p>
        <Table rows={[['Contexto', 'Sí', 'No'], ...BUTTONS.map((b) => [b.ctx, b.good, b.bad])]} />
      </Section>

      <Section title="Errores">
        <Callout tone="rule" title="Sí">
          <p>
            "No pudimos guardar los cambios. Vuelve a intentarlo." Frases concretas, en
            segunda persona, con acción posible.
          </p>
        </Callout>
        <Callout tone="warn" title="No">
          <p>
            Códigos HTTP, nombres de tabla, mensajes del proveedor, stack traces, rutas
            internas. La sanitización es responsabilidad del backend; el copy del error
            es responsabilidad del frontend.
          </p>
        </Callout>
        <Table rows={[['Contexto', 'Sí', 'No'], ...ERRORS.map((e) => [e.ctx, e.good, e.bad])]} />
      </Section>

      <Section title="Éxito">
        <Table rows={[['Contexto', 'Sí', 'No'], ...SUCCESS.map((s) => [s.ctx, s.good, s.bad])]} />
      </Section>

      <Section title="Estados vacíos">
        <Table rows={[['Contexto', 'Sí', 'No'], ...EMPTY.map((e) => [e.ctx, e.good, e.bad])]} />
      </Section>

      <Section title="Loading">
        <Table rows={[['Contexto', 'Sí', 'No'], ...LOADING.map((l) => [l.ctx, l.good, l.bad])]} />
      </Section>

      <Section title="Onboarding">
        <p>
          El primer mensaje debe decirle al usuario qué acaba de pasar y qué puede hacer
          ahora. No le explique qué es Deptartify — eso ya lo vio. Enséñele a usar lo que
          tiene delante.
        </p>
      </Section>

      <Section title="Soporte">
        <p>
          Si el usuario contacta a soporte, la respuesta debe sonar como el mismo Deptartify
          que ya conoce: claro, calmado, útil. Sin condescendencia. Sin promesa vacía.
        </p>
      </Section>
    </>
  );
}
