import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, Callout, BulletList, Cta } from '../components/Prose';

export function LogoPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Brand · Logo"
        title="Logo"
        lead="El logo actual está cerrado. Se conserva tal cual. Esta página documenta sus versiones, la zona de seguridad y los usos incorrectos."
      />

      <Section title="Versiones">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
          <div className="surface px-6 py-8 flex flex-col items-center justify-center gap-4 min-h-[180px]">
            <div style={{ filter: 'invert(1) hue-rotate(180deg)' }}>
              <img src="/brand/assets/logo-white.svg" alt="Departify logo principal" width={120} height={28} className="h-8 w-auto" />
            </div>
            <p className="text-xs muted">Principal</p>
          </div>
          <div className="surface px-6 py-8 flex flex-col items-center justify-center gap-4 min-h-[180px]">
            <div style={{ filter: 'invert(1) hue-rotate(180deg)' }}>
              <img src="/brand/assets/icon.svg" alt="Departify isotipo" width={56} height={56} className="h-14 w-14" />
            </div>
            <p className="text-xs muted">Isotipo</p>
          </div>
          <div className="surface bg-fg text-bg px-6 py-8 flex flex-col items-center justify-center gap-4 min-h-[180px]">
            <div className="bg-bg rounded-md p-1">
              <img src="/brand/assets/logo-white.svg" alt="Departify logo negativo" width={120} height={28} className="h-8 w-auto" />
            </div>
            <p className="text-xs opacity-70">Negativo (sobre claro)</p>
          </div>
        </div>
      </Section>

      <Section title="Zona de seguridad">
        <p>
          Mantén siempre una zona despejada alrededor del logo equivalente a la mitad del ancho
          del isotipo. En ese espacio no puede entrar texto, otros iconos ni bordes de la
          composición.
        </p>
      </Section>

      <Section title="Tamaño mínimo">
        <p>
          En digital, el logo completo nunca debe mostrarse por debajo de <strong>96 px</strong>{' '}
          de ancho. El isotipo no debe mostrarse por debajo de <strong>24 px</strong>.
        </p>
      </Section>

      <Section title="Fondos permitidos">
        <BulletList
          items={[
            'Sobre fondo negro (#000000) — uso principal.',
            'Sobre fondo blanco (#FFFFFF) — invertir el acento del isotipo o usar versión monocroma.',
            'Sobre superficies oscuras (#0A0A0A, #141414) — uso válido.',
            'Sobre fotografía: sólo si la zona del logo está libre de ruido y el contraste es suficiente.',
          ]}
        />
      </Section>

      <Section title="Usos incorrectos">
        <div className="surface mt-4 p-4 font-mono text-xs muted text-center">
          No rotar · No deformar · No recolorar el acento · No añadir sombras · No añadir bordes · No comprimir
        </div>
      </Section>

      <Section title="Descarga">
        <div className="flex flex-wrap gap-3">
          <Cta to="/brand/assets/logo.svg">Descargar logo.svg</Cta>
          <Cta to="/brand/assets/logo-white.svg" secondary>Descargar logo-white.svg</Cta>
          <Cta to="/brand/assets/logo-black.svg" secondary>Descargar logo-black.svg</Cta>
          <Cta to="/brand/assets/icon.svg" secondary>Descargar icon.svg</Cta>
          <Cta to="/brand/assets/wordmark.svg" secondary>Descargar wordmark.svg</Cta>
          <Cta to="/brand/assets/favicon.svg" secondary>Descargar favicon.svg</Cta>
        </div>
        <Callout tone="note" title="Los archivos SVG son la fuente oficial de verdad.">
          Para PNG, exportar desde SVG a 1×, 2×, 3×. No se distribuyen PNG pre-renderizados
          para evitar versiones obsoletas.
        </Callout>
      </Section>

      <Section title="Continuidad con la landing">
        <p>
          La landing oficial de Departify y Departify DNA comparten este logo sin cambios. No
          existen variantes separadas por canal. Si necesitas una variante que no está aquí, no
          la crees localmente: solicita al equipo de marca.
        </p>
      </Section>
    </>
  );
}