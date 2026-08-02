import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, BulletList, Callout } from '../components/Prose';

export function ImageryPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Brand · Imagery"
        title="Imagery"
        lead="La marca usa fotografía sobria, fondos oscuros y composición editorial. Cero decoración, cero illustration impostada."
      />

      <Section title="Fotografía">
        <BulletList
          items={[
            'Personas reales, ambientes reales. Nada de stock impostado.',
            'Luz natural o controlada. Sin filtros saturados.',
            'Composición editorial: mucho aire, sujeto desplazado, líneas limpias.',
            'Cuando se usa sobre negro, dejar zona despejada para el logo o el copy.',
          ]}
        />
      </Section>

      <Section title="Fondos">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
          {[
            { label: 'Black #000000', cls: 'bg-bg border-line-2' },
            { label: 'Surface #0A0A0A', cls: 'bg-surface border-line-2' },
            { label: 'Surface 2 #141414', cls: 'bg-surface-2 border-line-2' },
          ].map((f) => (
            <div key={f.label} className={`surface-2 flex items-center justify-center h-32 border ${f.cls}`}>
              <p className="text-sm muted">{f.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Composición">
        <p>
          La regla es simple: el sujeto respira. No recortamos al ras. No centramos por
          inercia. No superponemos más de dos elementos. La marca gana cuando la imagen
          desaparece y deja al usuario leer lo importante.
        </p>
      </Section>

      <Section title="Lo que nunca entra">
        <Callout tone="warn" title="Prohibido">
          <p>
            Gradientes decorativos, ilustraciones con niños / robots / animales antropomorfos,
            imágenes con overlays brillantes, capturas de pantalla recortadas de la app sin
            contexto, emojis a tamaño grande.
          </p>
        </Callout>
      </Section>
    </>
  );
}