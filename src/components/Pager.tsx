import { Link } from 'react-router-dom';

interface PagerProps {
  prev?: { to: string; label: string };
  next?: { to: string; label: string };
}

export function Pager({ prev, next }: PagerProps) {
  if (!prev && !next) return null;
  return (
    <nav aria-label="Pager" className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-4">
      {prev ? (
        <Link
          to={prev.to}
          className="surface group px-6 py-5 transition hover:border-line focus-ring"
        >
          <span className="eyebrow">Anterior</span>
          <p className="mt-2 font-medium text-fg group-hover:text-accent transition">{prev.label}</p>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
      {next ? (
        <Link
          to={next.to}
          className="surface group px-6 py-5 text-right transition hover:border-line focus-ring"
        >
          <span className="eyebrow">Siguiente</span>
          <p className="mt-2 font-medium text-fg group-hover:text-accent transition">{next.label}</p>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
    </nav>
  );
}