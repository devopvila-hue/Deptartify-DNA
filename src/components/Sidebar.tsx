import { Link, useLocation } from 'react-router-dom';
import { navGroups } from '../nav';

export function Sidebar() {
  const { pathname } = useLocation();
  return (
    <nav aria-label="Section navigation" className="text-sm">
      <p className="eyebrow mb-3">Sections</p>
      <ul className="space-y-4">
        {navGroups.map((g) => {
          const groupActive = g.entries.some(
            (e) => pathname === e.path || (e.children && e.children.some((c) => pathname === c.path)),
          );
          return (
            <li key={g.label}>
              <div className={`mb-1 text-[11px] uppercase tracking-[0.16em] ${groupActive ? 'text-fg' : 'text-muted'}`}>
                {g.label}
              </div>
              <ul className="space-y-1 border-l border-line-2 pl-3">
                {g.entries.map((e) => {
                  const active = pathname === e.path;
                  return (
                    <li key={e.path}>
                      <Link
                        to={e.path}
                        aria-current={active ? 'page' : undefined}
                        className={`block rounded-r-md py-1 pr-2 text-sm transition ${
                          active
                            ? 'border-l-2 border-accent -ml-[13px] pl-3 text-fg'
                            : 'text-fg-3 hover:text-fg'
                        }`}
                      >
                        {e.label}
                      </Link>
                      {e.children && (
                        <ul className="mt-1 ml-3 space-y-1 border-l border-line-2 pl-3">
                          {e.children.map((c) => {
                            const childActive = pathname === c.path;
                            return (
                              <li key={c.path}>
                                <Link
                                  to={c.path}
                                  aria-current={childActive ? 'page' : undefined}
                                  className={`block py-1 text-[13px] transition ${
                                    childActive ? 'text-accent' : 'text-muted hover:text-fg'
                                  }`}
                                >
                                  {c.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}