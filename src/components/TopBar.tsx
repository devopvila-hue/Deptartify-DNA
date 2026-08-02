import { Link, NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Logo } from './Logo';
import { navGroups } from '../nav';

export function TopBar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-bg/80 border-b border-line-2">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 md:px-8 py-4">
        <Link to="/" onClick={close} className="focus-ring rounded-md">
          <Logo size={32} />
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {navGroups.slice(0, 4).flatMap((g) =>
            g.entries.map((e) => (
              <NavLink
                key={e.path}
                to={e.path}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm rounded-md transition focus-ring ${
                    isActive ? 'text-accent' : 'text-fg-3 hover:text-fg'
                  }`
                }
              >
                {e.label}
              </NavLink>
            )),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/overview"
            className="hidden md:inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:opacity-90 focus-ring"
          >
            Explorar
            <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-line-2 focus-ring"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-line-2">
          <nav className="mx-auto max-w-[1400px] px-5 py-4 flex flex-col">
            {navGroups.map((g) => (
              <div key={g.label} className="py-2">
                <div className="eyebrow mb-2">{g.label}</div>
                {g.entries.map((e) => (
                  <Link
                    key={e.path}
                    to={e.path}
                    onClick={close}
                    className={`block py-2 text-sm ${
                      pathname === e.path ? 'text-accent' : 'text-fg-3'
                    }`}
                  >
                    {e.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}