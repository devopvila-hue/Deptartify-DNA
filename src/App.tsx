import { Routes, Route, Navigate } from 'react-router-dom';
import { Shell } from './components/Shell';
import { ScrollToTop } from './components/ScrollToTop';
import { routes } from './nav';

function NotFound() {
  return (
    <Shell>
      <section className="mx-auto max-w-3xl px-6 py-32 text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-2 mt-4">Página no encontrada</h1>
        <p className="lead mt-4">El recurso que buscas no existe o se movió.</p>
        <a href="/" className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90 focus-ring">
          Volver al inicio
        </a>
      </section>
    </Shell>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Shell />}>
          <Route index element={<Navigate to="/overview" replace />} />
        </Route>
        {routes.map((r) => (
          <Route
            key={r.path}
            path={r.path}
            element={
              <Shell>
                <r.component />
              </Shell>
            }
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}