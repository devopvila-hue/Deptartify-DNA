import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function Shell({ children }: { children?: ReactNode }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="min-h-full bg-bg text-fg">
      <TopBar />
      <div className="mx-auto flex w-full max-w-[1400px] gap-8 px-5 md:px-8 pt-6 md:pt-10 pb-24">
        {!isHome && (
          <aside className="hidden md:block w-[260px] shrink-0 sticky top-24 self-start">
            <Sidebar />
          </aside>
        )}
        <main className={`min-w-0 flex-1 ${isHome ? '' : 'max-w-[820px]'}`}>{children}</main>
      </div>
      <footer className="border-t border-line-2 mt-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 py-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Logo size={28} />
            <span className="fine text-xs">Deptartify DNA · Identity system v0.1</span>
          </div>
          <nav className="flex flex-wrap items-center gap-5 text-sm muted">
            <Link to="/brand" className="hover:text-fg transition">Brand</Link>
            <Link to="/design-system" className="hover:text-fg transition">Design system</Link>
            <Link to="/voice" className="hover:text-fg transition">Voice</Link>
            <Link to="/architecture" className="hover:text-fg transition">Architecture</Link>
            <Link to="/press-kit" className="hover:text-fg transition">Press kit</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}