import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Swatch, Cta } from '../components/Prose';

export function PressKitPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Company · Press kit"
        title="Press kit"
        lead="Logos, paleta, descripciones y boilerplate. Para medios, partners, conferenciantes y quien necesite Departify en su publicación."
      />

      <Section title="Logos">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
          <div className="surface p-8 flex flex-col items-center justify-center gap-4 min-h-[180px]">
            <div style={{ filter: 'invert(1) hue-rotate(180deg)' }}>
              <img src="/brand/assets/logo-white.svg" alt="Departify logo principal" width={140} height={32} className="h-8 w-auto" />
            </div>
            <p className="text-xs muted">Principal</p>
          </div>
          <div className="surface p-8 flex flex-col items-center justify-center gap-4 min-h-[180px]">
            <div style={{ filter: 'invert(1) hue-rotate(180deg)' }}>
              <img src="/brand/assets/icon.svg" alt="Departify isotipo" width={56} height={56} className="h-14 w-14" />
            </div>
            <p className="text-xs muted">Isotipo</p>
          </div>
          <div className="surface bg-fg text-bg p-8 flex flex-col items-center justify-center gap-4 min-h-[180px]">
            <div className="bg-bg rounded-md p-1">
              <img src="/brand/assets/logo-white.svg" alt="Departify logo monocromo" width={140} height={32} className="h-8 w-auto" />
            </div>
            <p className="text-xs opacity-70">Monocromo</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 mt-4">
          <Cta to="/brand/assets/logo.svg">Descargar logo.svg</Cta>
          <Cta to="/brand/assets/logo-white.svg" secondary>Descargar logo-white.svg</Cta>
          <Cta to="/brand/assets/logo-black.svg" secondary>Descargar logo-black.svg</Cta>
          <Cta to="/brand/assets/icon.svg" secondary>Descargar icon.svg</Cta>
          <Cta to="/brand/assets/wordmark.svg" secondary>Descargar wordmark.svg</Cta>
          <Cta to="/brand/assets/favicon.svg" secondary>Descargar favicon.svg</Cta>
        </div>
      </Section>

      <Section title="Paleta">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
          <Swatch name="Accent" hex="#CCFF00" role="Único acento" ink="black" />
          <Swatch name="Black" hex="#000000" role="Fondo dominante" />
          <Swatch name="White" hex="#FFFFFF" role="Texto" />
        </div>
      </Section>

      <Section title="Boilerplate — descripción corta">
        <div className="surface p-6 font-mono text-sm">
          Departify es la plataforma operativa que dirige una empresa entera. El Director
          Ejecutivo delega a departamentos, los departamentos ejecutan, los resultados
          llegan al usuario.
        </div>
      </Section>

      <Section title="Boilerplate — descripción larga">
        <div className="surface p-6 font-mono text-sm">
          Departify es una plataforma operativa para empresas. El usuario habla con un
          Director Ejecutivo que descompone cada intención en un plan. Cada paso del plan
          se delega a un departamento — Marketing, Ventas, Operaciones, Finanzas, Personas
          o Producto. Los departamentos ejecutan, devuelven resultados, y el Director los
          consolida. Mientras esto ocurre, el usuario solo ve resultados limpios, sin la
          coordinación interna. La memoria corporativa mantiene doce ficheros Markdown
          sincronizados con cada conversación.
        </div>
      </Section>

      <Section title="Datos de contacto (placeholder)">
        <div className="surface p-6">
          <p className="text-sm muted">Email · Web · Dirección</p>
          <p className="mt-2 font-mono text-sm">[email] · [web] · [dirección]</p>
          <p className="text-xs muted mt-3">
            Marcado como placeholder. Completar antes de distribuir.
          </p>
        </div>
      </Section>

      <Section title="Guía rápida de uso">
        <ol className="space-y-2 mt-2">
          <li className="flex gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-2 text-xs muted">1</span>
            <span>Usa el logo SVG vectorial siempre que puedas.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-2 text-xs muted">2</span>
            <span>Respeta la zona de seguridad equivalente a la mitad del isotipo.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-2 text-xs muted">3</span>
            <span>No modifiques la saturación del acento.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-2 text-xs muted">4</span>
            <span>Si necesitas una variante que no está aquí, no la crees localmente.</span>
          </li>
        </ol>
      </Section>
    </>
  );
}