import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

export function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <header className="mb-12">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display-2 mt-4">{title}</h1>
      {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
    </header>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-16 first:mt-0">
      <h2 className="h1 mb-6">{title}</h2>
      <div className="space-y-5 text-fg-3 leading-relaxed">{children}</div>
    </section>
  );
}

export function Callout({ tone = 'note', title, children }: { tone?: 'note' | 'rule' | 'warn'; title: string; children: ReactNode }) {
  const accent =
    tone === 'rule' ? 'border-accent' : tone === 'warn' ? 'border-line' : 'border-line-2';
  return (
    <aside className={`surface mt-6 border-l-2 ${accent} px-6 py-5`}>
      <p className="eyebrow mb-2">{tone === 'rule' ? 'Regla' : tone === 'warn' ? 'Atención' : 'Nota'}</p>
      <p className="text-fg font-medium">{title}</p>
      <div className="mt-2 text-fg-3 text-sm leading-relaxed">{children}</div>
    </aside>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-sm bg-surface-2 border border-line-2 px-1.5 py-0.5 font-mono text-[0.9em] text-fg-2">
      {children}
    </code>
  );
}

export function Table({ rows }: { rows: Array<readonly string[]> }) {
  return (
    <div className="surface mt-6 overflow-hidden">
      <table className="w-full text-sm">
        <tbody>
          {rows.map((row, i) => {
            const first = row[0] ?? '';
            const rest = row.slice(1);
            return (
              <tr key={`${first}-${i}`} className="border-b border-line-2 last:border-0">
                <td className="py-3 px-4 muted w-1/3 align-top font-medium">{first}</td>
                {rest.map((cell, j) => (
                  <td key={j} className="py-3 px-4 text-fg-2 align-top">{cell}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 mt-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function Swatch({ name, hex, role, ink = 'black' }: { name: string; hex: string; role?: string; ink?: 'black' | 'white' }) {
  return (
    <div className="surface overflow-hidden">
      <div
        className="h-24 flex items-end justify-between p-4"
        style={{ background: hex, color: ink === 'black' ? '#000' : '#fff' }}
      >
        <span className="font-mono text-xs opacity-80">{hex}</span>
      </div>
      <div className="px-4 py-3 border-t border-line-2">
        <p className="font-medium text-fg">{name}</p>
        {role && <p className="muted text-xs mt-0.5">{role}</p>}
      </div>
    </div>
  );
}

export function Token({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-line-2 py-3">
      <span className="muted text-sm">{name}</span>
      <code className="font-mono text-xs text-fg-2">{value}</code>
    </div>
  );
}

export function Cta({ to, children, secondary = false }: { to: string; children: ReactNode; secondary?: boolean }) {
  const base = 'inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition focus-ring';
  return secondary ? (
    <Link to={to} className={`${base} border border-line bg-surface text-fg hover:bg-surface-2`}>
      {children}
    </Link>
  ) : (
    <Link to={to} className={`${base} bg-accent text-black hover:opacity-90`}>
      {children}
    </Link>
  );
}