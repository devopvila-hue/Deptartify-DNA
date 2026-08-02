import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout } from '../components/Prose';

export function WritingPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Voice · Writing guide"
        title="Writing guide"
        lead="Cómo se escribe Deptartify. Reglas mínimas para que cada texto suene como la misma persona."
      />

      <Section title="Frases cortas">
        <p>
          Una idea por frase. Una acción por botón. Un beneficio por titular. Las frases
          largas son legítimas cuando tienen estructura clara; las frases largas por inercia
          no lo son.
        </p>
      </Section>

      <Section title="Voz activa">
        <p>
          "Configura tu departamento" no "Tu departamento puede ser configurado". La voz
          pasiva diluye. La activa responsabiliza y guía.
        </p>
      </Section>

      <Section title="Tú, no nosotros">
        <p>
          Habla al usuario en segunda persona. "Tu empresa", "tu sala ejecutiva", "tu
          configuración". Evita "el sistema", "la plataforma" cuando puedas decir "tú".
        </p>
      </Section>

      <Section title="Mayúsculas y puntuación">
        <p>
          Sentence case en encabezados, navegación y botones. Title case solo en marketing
          cuando aporta. Punto final en mensajes completos. Sin exclamaciones en copy de
          producto. Sin emojis decorativos.
        </p>
      </Section>

      <Section title="Errores que sí se muestran al usuario">
        <Callout tone="rule" title="Sí">
          <p>
            "No pudimos guardar los cambios. Vuelve a intentarlo." Frases concretas, en
            segunda persona, con acción posible.
          </p>
        </Callout>
      </Section>

      <Section title="Errores que nunca se muestran al usuario">
        <Callout tone="warn" title="No">
          <p>
            Códigos HTTP, nombres de tabla, mensajes del proveedor, stack traces, rutas
            internas. La sanitización es responsabilidad del backend; el copy del error
            es responsabilidad del frontend.
          </p>
        </Callout>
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