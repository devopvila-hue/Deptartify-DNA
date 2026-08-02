import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout } from '../components/Prose';

export function VoicePage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Voice"
        title="Voz y tono"
        lead="Deptartify habla como un profesional que sabe lo que hace, pero no presume. Esa es toda la personalidad que necesitamos."
      />

      <Section title="Deptartify habla como">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
          {[
            { t: 'Claro', d: 'Dice lo que hay que decir. Sin rodeos.' },
            { t: 'Seguro', d: 'No necesita adornarse para sonar competente.' },
            { t: 'Humano', d: 'Reconoce al usuario. No le habla a una categoría.' },
            { t: 'Directo', d: 'Una acción, una frase. Sin ruido.' },
            { t: 'Profesional', d: 'Conoce el dominio y se nota.' },
            { t: 'Accesible', d: 'Cero jerga, salvo donde aporta precisión.' },
          ].map((t) => (
            <div key={t.t} className="surface-2 px-5 py-4">
              <p className="font-medium text-fg">{t.t}</p>
              <p className="text-sm muted mt-1">{t.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Deptartify no habla como">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
          {[
            { t: 'Robot', d: 'Cero "Lo siento, no puedo ayudar con eso".' },
            { t: 'Laboratorio de IA', d: 'Cero "como modelo de lenguaje".' },
            { t: 'Consultora genérica', d: 'Cero "soluciones integrales de valor añadido".' },
            { t: 'Empresa críptica', d: 'Cero "orquestación paradigmática".' },
            { t: 'Vendedor agresivo', d: 'Cero "¡No te pierdas esta oportunidad!".' },
            { t: 'Gurú tecnológico', d: 'Cero "disrupción", "revolucionario", "game changer".' },
          ].map((t) => (
            <div key={t.t} className="surface-2 px-5 py-4">
              <p className="font-medium text-fg">{t.t}</p>
              <p className="text-sm muted mt-1">{t.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Lo que el producto vende">
        <Callout tone="rule" title="Resultado, no tecnología">
          <p>
            Deptartify vende departamentos operativos, decisiones y resultados. No vende
            tecnología abstracta. Los términos técnicos aparecen en documentación
            técnica explícita y nunca en marketing, onboarding, soporte ni ventas.
          </p>
        </Callout>
      </Section>

      <Section title="Palabras prohibidas en producto">
        <div className="surface mt-4 p-4 font-mono text-xs muted text-center">
          modelos · tokens · embeddings · prompts · LLM · OpenClaw · MCP
        </div>
        <p className="text-sm muted mt-2">
          Sí aparecen dentro de <Link to="/architecture" className="text-fg-3 underline">/architecture</Link>{' '}
          y <Link to="/qa" className="text-fg-3 underline">/qa</Link>, donde el lector
          espera encontrarlos.
        </p>
      </Section>
    </>
  );
}