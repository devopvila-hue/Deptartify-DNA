import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Cta } from '../components/Prose';

export function OverviewPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden -mx-5 md:-mx-8 px-5 md:px-8 pt-20 md:pt-28 pb-20 md:pb-28">
        <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-60" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg"
        />
        <div className="relative mx-auto max-w-[820px]">
          <Logo size={56} withWordmark={false} />
          <p className="eyebrow mt-10">Deptartify DNA · Identity system</p>
          <h1 className="display-1 mt-4">
            Una marca. Un sistema visual. Una experiencia continua.
          </h1>
          <p className="lead mt-6">
            Deptartify DNA es el manual oficial de marca, diseño, voz, producto y arquitectura
            de Deptartify. Una sola fuente de verdad para construir cualquier superficie con la
            misma identidad.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Cta to="/brand">Explorar el sistema →</Cta>
            <Cta to="/brand/logo" secondary>Ver la marca</Cta>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mt-24">
        <p className="eyebrow">Qué es</p>
        <h2 className="display-2 mt-4 max-w-3xl">
          Una guía para construir Deptartify en cualquier pantalla.
        </h2>
        <p className="lead mt-6 max-w-2xl">
          Deptartify es una plataforma operativa para empresas. Deptartify DNA existe para que
          cada departamento, cada pantalla, cada mensaje hablado o escrito se sienta parte del
          mismo ecosistema.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { t: 'Marca', d: 'Logo, color, tipografía, voz. La identidad visual cerrada que conecta toda la experiencia.' },
            { t: 'Producto', d: 'Cómo se ve y cómo se comporta Deptartify. Departamentos, agentes y la sala ejecutiva.' },
            { t: 'Arquitectura', d: 'Cómo está construido. Capas, responsabilidades y aislamiento entre organizaciones.' },
          ].map((b) => (
            <div key={b.t} className="surface px-6 py-5">
              <p className="eyebrow">{b.t}</p>
              <p className="mt-3 text-fg-3">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PILARES */}
      <section className="mt-24">
        <p className="eyebrow">Pilares</p>
        <h2 className="display-2 mt-4 max-w-3xl">
          Cinco principios que no negociamos.
        </h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { t: 'Claridad', d: 'Nada de ambigüedad.' },
            { t: 'Confianza', d: 'Nada que parezca improvisado.' },
            { t: 'Consistencia', d: 'Lo mismo en cada pantalla.' },
            { t: 'Humanidad', d: 'La tecnología se siente humana.' },
            { t: 'Precisión', d: 'Cero ruido visual.' },
          ].map((p) => (
            <div key={p.t} className="surface px-5 py-5">
              <p className="font-semibold text-fg">{p.t}</p>
              <p className="mt-2 text-sm muted">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="mt-24">
        <p className="eyebrow">Destacados</p>
        <h2 className="display-2 mt-4 max-w-3xl">Por dónde empezar.</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { to: '/brand/logo', t: 'Logo', d: 'Variantes, zona de seguridad, usos incorrectos.' },
            { to: '/brand/colors', t: 'Colores', d: 'Una paleta cerrada. Negro, acento, neutros.' },
            { to: '/brand/premium-glass', t: 'Premium Glass', d: 'Lenguaje visual. 90/10. Solo en superficies flotantes.' },
            { to: '/design-system/buttons', t: 'Botones', d: 'Estados, jerarquía, foco visible.' },
            { to: '/contract', t: 'AI Contract', d: 'Norma oficial para todos los agentes.' },
            { to: '/company/executive-director', t: 'Executive Director', d: 'Cómo piensa y opera el Director Ejecutivo.' },
            { to: '/company/marketplace', t: 'Department Marketplace', d: 'Cómo se instalan, licencionan y evolucionan los departamentos.' },
            { to: '/company/provisioning-engine', t: 'Provisioning Engine', d: 'El motor que materializa cada orden del Marketplace.' },
            { to: '/landing', t: 'Landing Guidelines', d: 'Manual para construir landings.' },
            { to: '/application', t: 'Application Guidelines', d: 'Manual para construir aplicaciones.' },
            { to: '/voice', t: 'Voz', d: 'Cómo habla Deptartify (y cómo no).' },
            { to: '/company/departments/marketing', t: 'Marketing Bible', d: 'Documento funcional del departamento de Marketing.' },
            { to: '/company/departments/sales', t: 'Sales Bible', d: 'Cómo opera Ventas de extremo a extremo.' },
            { to: '/company/departments/customer-success', t: 'Customer Success', d: 'Retención, salud de cuenta, expansión.' },
            { to: '/company/departments/finance', t: 'Finance', d: 'Presupuesto, conciliaciones, reporte ejecutivo.' },
            { to: '/company/departments/hr', t: 'HR', d: 'Personas, contratos, desarrollo, bajas.' },
            { to: '/company/departments/legal', t: 'Legal', d: 'Filtro jurídico sobre plantillas y cláusulas.' },
            { to: '/company/departments/operations', t: 'Operations', d: 'Salud agregada y provisioning de departamentos.' },
            { to: '/company/departments/it', t: 'IT', d: 'Infraestructura crítica, accesos, SLA del helpdesk.' },
            { to: '/company/departments/analytics', t: 'Analytics', d: 'Catálogo de métricas e interpretación ejecutiva.' },
            { to: '/company/departments/product', t: 'Product', d: 'Roadmap priorizado por outcomes.' },
            { to: '/company/departments/procurement', t: 'Procurement', d: 'Compras al mejor coste total con Compliance y Security.' },
            { to: '/company/departments/compliance', t: 'Compliance', d: 'Regulación, controles y evidencia.' },
            { to: '/company/departments/security', t: 'Security', d: 'Protección CIA, gestión del riesgo.' },
            { to: '/company/departments/data', t: 'Data', d: 'Gobierno del dato: catálogo, linaje, calidad.' },
            { to: '/company/departments/ai-engineering', t: 'AI Engineering', d: 'Stack de IA evaluado y trazable.' },
          ].map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="surface group px-6 py-6 transition hover:border-line focus-ring"
            >
              <p className="font-semibold text-fg group-hover:text-accent transition">{c.t}</p>
              <p className="mt-2 text-sm muted">{c.d}</p>
              <p className="mt-4 text-xs text-fg-3 group-hover:text-accent transition">Abrir →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ACCESO RÁPIDO */}
      <section className="mt-24">
        <p className="eyebrow">Acceso rápido</p>
        <h2 className="display-2 mt-4 max-w-3xl">Todo el sistema, una columna.</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { to: '/brand', t: 'Brand' },
            { to: '/design-system', t: 'Design system' },
            { to: '/voice', t: 'Voice & tone' },
            { to: '/writing', t: 'Writing guide' },
            { to: '/product', t: 'Product' },
            { to: '/architecture', t: 'Architecture' },
            { to: '/security', t: 'Security' },
            { to: '/qa', t: 'QA & stability' },
            { to: '/company', t: 'Company' },
            { to: '/press-kit', t: 'Press kit' },
            { to: '/contract', t: 'AI Contract' },
            { to: '/landing', t: 'Landing Guidelines' },
            { to: '/application', t: 'Application Guidelines' },
            { to: '/company/executive-director', t: 'Executive Director' },
            { to: '/company/marketplace', t: 'Department Marketplace' },
            { to: '/company/provisioning-engine', t: 'Provisioning Engine' },
            { to: '/company/departments/marketing', t: 'Marketing' },
            { to: '/company/departments/sales', t: 'Sales' },
            { to: '/company/departments/customer-success', t: 'Customer Success' },
            { to: '/company/departments/finance', t: 'Finance' },
            { to: '/company/departments/hr', t: 'HR' },
            { to: '/company/departments/legal', t: 'Legal' },
            { to: '/company/departments/operations', t: 'Operations' },
            { to: '/company/departments/it', t: 'IT' },
            { to: '/company/departments/analytics', t: 'Analytics' },
            { to: '/company/departments/product', t: 'Product' },
            { to: '/company/departments/procurement', t: 'Procurement' },
            { to: '/company/departments/compliance', t: 'Compliance' },
            { to: '/company/departments/security', t: 'Security' },
            { to: '/company/departments/data', t: 'Data' },
            { to: '/company/departments/ai-engineering', t: 'AI Engineering' },
            { to: '/changelog', t: 'Changelog' },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="surface-2 px-5 py-4 text-sm text-fg-3 hover:text-fg hover:bg-surface transition focus-ring"
            >
              {l.t}
            </Link>
          ))}
        </div>
      </section>

      {/* DEPARTMENT BIBLES */}
      <section className="mt-24">
        <p className="eyebrow">Department Bibles</p>
        <h2 className="display-2 mt-4 max-w-3xl">
          Una Bible por departamento. Misma estructura. Mismo contrato.
        </h2>
        <p className="lead mt-6 max-w-2xl">
          Cada Department Bible documenta el comportamiento funcional de su área
          en 19 secciones: qué es, qué no es, responsabilidades, cómo piensa,
          proceso de decisión, onboarding, Corporate Memory, Quick Actions,
          KPIs, conectores, Skills, applications, delegación, escalado,
          comunicación y checklist operativo. Funcionan con cualquier IA que
          respete el contrato.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { to: '/company/departments/marketing', t: 'Marketing' },
            { to: '/company/departments/sales', t: 'Sales' },
            { to: '/company/departments/customer-success', t: 'Customer Success' },
            { to: '/company/departments/finance', t: 'Finance' },
            { to: '/company/departments/hr', t: 'HR' },
            { to: '/company/departments/legal', t: 'Legal' },
            { to: '/company/departments/operations', t: 'Operations' },
            { to: '/company/departments/it', t: 'IT' },
            { to: '/company/departments/analytics', t: 'Analytics' },
            { to: '/company/departments/product', t: 'Product' },
            { to: '/company/departments/procurement', t: 'Procurement' },
            { to: '/company/departments/compliance', t: 'Compliance' },
            { to: '/company/departments/security', t: 'Security' },
            { to: '/company/departments/data', t: 'Data' },
            { to: '/company/departments/ai-engineering', t: 'AI Engineering' },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="surface-2 px-5 py-4 text-sm text-fg-3 hover:text-fg hover:bg-surface transition focus-ring"
            >
              {l.t} →
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Link
            to="/company/executive-director"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            Volver a Executive Director Bible →
          </Link>
        </div>
      </section>

      {/* MARKETPLACE */}
      <section className="mt-24">
        <p className="eyebrow">Marketplace</p>
        <h2 className="display-2 mt-4 max-w-3xl">
          Departamentos completos, no piezas sueltas.
        </h2>
        <p className="lead mt-6 max-w-2xl">
          El Department Marketplace entrega departamentos completos con
          manager, empleados, memoria, conectores, skills y applications ya
          enlazados. La licencia es empresarial, no por uso. El ciclo de
          vida es estricto y reversible.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="surface-2 px-6 py-5">
            <p className="eyebrow">Filosofía</p>
            <ul className="mt-3 space-y-2 text-sm text-fg-3">
              <li>— Deptartify vende capacidad empresarial completa.</li>
              <li>— OpenCloud instala esa capacidad como un departamento.</li>
              <li>— No se factura por IA, modelos, prompts o tokens.</li>
              <li>— El cliente compra un equipo, no una API.</li>
            </ul>
          </div>
          <div className="surface-2 px-6 py-5">
            <p className="eyebrow">Cobertura contractual</p>
            <ul className="mt-3 space-y-2 text-sm text-fg-3">
              <li>— Department Catalog y ficha de cada departamento.</li>
              <li>— Department Lifecycle: 10 estados con condiciones estrictas.</li>
              <li>— Instalación, licencias Starter → Enterprise, evolución.</li>
              <li>— Suspensión reversible, Provisioning Engine, Golden Image.</li>
            </ul>
          </div>
        </div>
        <div className="mt-6">
          <Link
            to="/company/marketplace"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black hover:opacity-90 transition focus-ring"
          >
            Leer el Department Marketplace Bible →
          </Link>
        </div>
      </section>

      {/* PROVISIONING ENGINE */}
      <section className="mt-24">
        <p className="eyebrow">Provisioning Engine</p>
        <h2 className="display-2 mt-4 max-w-3xl">
          El motor que materializa cada departamento.
        </h2>
        <p className="lead mt-6 max-w-2xl">
          El Provisioning Engine es el único actor autorizado para desplegar,
          actualizar o suspender los recursos de un departamento. Trabaja
          con idempotencia, auditoría y rollback obligatorio. Cloud-agnostic
          por contrato.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="surface-2 px-6 py-5">
            <p className="eyebrow">Qué garantiza</p>
            <ul className="mt-3 space-y-2 text-sm text-fg-3">
              <li>— Paridad entre cuentas del mismo tier (Golden Image).</li>
              <li>— Quick Actions visibles el primer día.</li>
              <li>— Health Checks antes de pasar a Operational.</li>
              <li>— Rollback probado para cambios MAJOR.</li>
              <li>— Idempotencia y trazabilidad de orden a evento.</li>
            </ul>
          </div>
          <div className="surface-2 px-6 py-5">
            <p className="eyebrow">Cobertura contractual</p>
            <ul className="mt-3 space-y-2 text-sm text-fg-3">
              <li>— Flujo completo: Cliente → Marketplace → Engine → Golden Image → Empresa operativa.</li>
              <li>— 11 estados estrictos del Provisioning Lifecycle.</li>
              <li>— DB, Storage, Runtime, dominios y SSL/DNS.</li>
              <li>— Applications, Connectors, AI Providers y MCP.</li>
              <li>— Auditoría, observabilidad y escalabilidad hasta 1000+.</li>
            </ul>
          </div>
        </div>
        <div className="mt-6">
          <Link
            to="/company/provisioning-engine"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black hover:opacity-90 transition focus-ring"
          >
            Leer el Provisioning Engine Bible →
          </Link>
        </div>
      </section>

      {/* SOURCE OF TRUTH */}
      <section className="mt-24">
        <p className="eyebrow">Source of Truth</p>
        <h2 className="display-2 mt-4 max-w-3xl">
          Deptartify-DNA es la única referencia oficial del diseño.
        </h2>
        <p className="lead mt-6 max-w-2xl">
          Antes de modificar <code className="font-mono text-sm">departia</code>,{' '}
          <code className="font-mono text-sm">opencloud-client</code> o cualquier
          producto futuro, el agente debe consultar primero Deptartify-DNA. Si un
          componente no existe, primero se crea aquí; después se reutiliza.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="surface-2 px-6 py-5">
            <p className="eyebrow">Regla</p>
            <ul className="mt-3 space-y-2 text-sm text-fg-3">
              <li>— Ningún agente inventa un componente nuevo fuera del DNA.</li>
              <li>— Si falta, se documenta primero aquí; después se implementa en destino.</li>
              <li>— Los tokens se importan, no se redefinen.</li>
              <li>— Las decisiones visuales se toman aquí, no en cada producto.</li>
            </ul>
          </div>
          <div className="surface-2 px-6 py-5">
            <p className="eyebrow">Productos Deptartify</p>
            <ul className="mt-3 space-y-2 text-sm text-fg-3">
              <li>— <code className="font-mono">departia</code> — landing pública.</li>
              <li>— <code className="font-mono">opencloud-client</code> — aplicación autenticada.</li>
              <li>— <code className="font-mono">Deptartify-DNA</code> — manual oficial (este sitio).</li>
              <li>— Futuros productos — usan la misma base visual.</li>
            </ul>
          </div>
        </div>
        <div className="mt-6">
          <Link
            to="/contract"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            Leer el AI Implementation Contract →
          </Link>
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link
            to="/landing"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            Landing Guidelines →
          </Link>
          <Link
            to="/application"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            Application Guidelines →
          </Link>
          <Link
            to="/company/executive-director"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            Executive Director Bible →
          </Link>
          <Link
            to="/company/marketplace"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            Department Marketplace Bible →
          </Link>
          <Link
            to="/company/provisioning-engine"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            Provisioning Engine Bible →
          </Link>
          <Link
            to="/company/departments/marketing"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            Marketing Bible →
          </Link>
          <Link
            to="/company/departments/ai-engineering"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            AI Engineering Bible →
          </Link>
        </div>
      </section>

      {/* CURRENT VISUAL STANDARD */}
      <section className="mt-24">
        <p className="eyebrow">Current Visual Standard</p>
        <h2 className="display-2 mt-4 max-w-3xl">
          El producto es la fuente de verdad visual.
        </h2>
        <p className="lead mt-6 max-w-2xl">
          A partir del 2 de agosto de 2026, este manual deja de ser estático.
          Cada mejora validada durante Customer Zero se incorpora al estándar
          visual tras aprobación del Product Owner. El DNA refleja lo que el
          producto demuestra, no al revés.
        </p>

        <div className="mt-10 surface-2 px-6 md:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="eyebrow">Acento</p>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className="inline-block h-10 w-10 rounded-md border border-line"
                  style={{ backgroundColor: '#d8ff62' }}
                  aria-label="Acento #d8ff62"
                />
                <div>
                  <p className="font-mono text-sm">#d8ff62</p>
                  <p className="text-xs muted">Sustituye a #CCFF00</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-fg-3">
                Identidad más premium, menos agresiva. El acento se usa con
                moderación: CTA, focus, enlaces activos.
              </p>
            </div>

            <div>
              <p className="eyebrow">Background</p>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className="inline-block h-10 w-10 rounded-md border border-line"
                  style={{ backgroundColor: '#080908' }}
                  aria-label="Background #080908"
                />
                <div>
                  <p className="font-mono text-sm">#080908</p>
                  <p className="text-xs muted">Sustituye a #000000</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-fg-3">
                Reduce fatiga visual, mejor profundidad, más elegante. Las
                superficies elevadas (#151815) y soft (#1b1f1b) se conservan.
              </p>
            </div>

            <div>
              <p className="eyebrow">Tipografía</p>
              <div className="mt-3">
                <p className="font-display text-2xl">Fraunces</p>
                <p className="font-sans text-sm muted">Geist (sans) + Geist Mono</p>
              </div>
              <p className="mt-4 text-sm text-fg-3">
                Fraunces aporta personalidad. Geist aporta limpieza. Sustituye
                a "Inter única". Combinación memorable para una marca premium.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-line-2">
            <p className="eyebrow">Regla</p>
            <p className="mt-3 text-sm text-fg-3 max-w-2xl">
              Todo cambio visual validado en producción sustituye automáticamente
              al estándar anterior del DNA tras aprobación del Product Owner. El
              DNA es un documento vivo. Primero producto. Después documentación.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Link
            to="/changelog"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg hover:bg-surface-2 transition focus-ring"
          >
            Ver changelog v0.9 →
          </Link>
        </div>
      </section>

      {/* PRINCIPIO FINAL */}
      <section className="mt-24 surface px-8 md:px-12 py-12 md:py-16 text-center">
        <p className="eyebrow">Principio fundamental</p>
        <p className="display-2 mt-6 max-w-2xl mx-auto">
          Cada decisión responde a una sola pregunta: ¿un usuario reconocería que esto es
          Deptartify?
        </p>
      </section>
    </>
  );
}