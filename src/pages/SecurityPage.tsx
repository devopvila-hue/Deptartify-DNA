import { Breadcrumb } from '../components/Breadcrumb';
import { PageHeader, Section, BulletList } from '../components/Prose';

export function SecurityPage() {
  return (
    <>
      <Breadcrumb />
      <PageHeader
        eyebrow="Product · Security"
        title="Seguridad"
        lead="Cómo protege Deptartify a cada organización, sus datos y sus sesiones."
      />

      <Section title="Autenticación">
        <BulletList
          items={[
            'Supabase Auth gestiona identidades. El password nunca toca el middleware.',
            'El middleware firma una cookie httpOnly con el id de usuario y organización.',
            'La sesión tiene expiración explícita. El logout la invalida server-side (denylist).',
          ]}
        />
      </Section>

      <Section title="Aislamiento multi-tenant">
        <BulletList
          items={[
            'Cada tabla multi-tenant lleva organization_id. RLS impide lecturas cruzadas.',
            'El middleware filtra por organización en cada query.',
            'Las queries batch usan .in() sobre department_key dentro de organization_id.',
            'Una organización nunca ve datos de otra.',
          ]}
        />
      </Section>

      <Section title="Errores sanitizados">
        <BulletList
          items={[
            'El cliente nunca recibe nombres de tabla, columnas, constraints, SQL, stack traces.',
            'El servidor loggea el error completo internamente.',
            'El cliente recibe un mensaje genérico con el código HTTP correcto.',
            'Códigos seguros se mapean a mensajes traducibles en frontend.',
          ]}
        />
      </Section>

      <Section title="Permisos">
        <BulletList
          items={[
            'Cada grant endpoint exige assertPermission() antes de operar.',
            'Los owners de organización tienen rol departamental admin por defecto.',
            'Departamentos tienen roles: owner, admin, manager, member, viewer.',
            'Cada rol tiene permisos explícitos; nada es implícito.',
          ]}
        />
      </Section>

      <Section title="Orquestaciones y heartbeats">
        <BulletList
          items={[
            'El orchestrator aplica sweep periódico: cada step con timeout expirado se marca como failed.',
            'El heartbeat solo regenera memoria cuando Company tiene contenido útil (no filas vacías).',
            'El endpoint de sesión siempre devuelve 200 — un usuario anónimo nunca recibe 401.',
          ]}
        />
      </Section>
    </>
  );
}