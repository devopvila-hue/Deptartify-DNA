import { Link, useLocation } from 'react-router-dom';
import { navGroups } from '../nav';

export function Breadcrumb() {
  const { pathname } = useLocation();
  let foundParent: { path: string; label: string } | null = null;
  for (const g of navGroups) {
    for (const e of g.entries) {
      if (e.children) {
        const c = e.children.find((c) => c.path === pathname);
        if (c) {
          foundParent = { path: e.path, label: e.label };
        }
      }
    }
  }
  if (!foundParent) return null;
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm muted">
      <ol className="flex items-center gap-2">
        <li>
          <Link to={foundParent.path} className="hover:text-fg transition">
            {foundParent.label}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-fg-2">
          {pathname.split('/').pop()?.replace(/-/g, ' ')}
        </li>
      </ol>
    </nav>
  );
}