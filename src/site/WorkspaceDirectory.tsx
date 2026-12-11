'use client';

import { LayoutGrid, Zap } from './icons';
import { useEffect, useState, type ReactNode } from 'react';
import { ToolMark } from '@/ui/ToolMark';
import { workspace as w } from '@/strings/site/workspace';

type Section = { id: string; label: string; mark?: string; content: ReactNode };
export function WorkspaceDirectory({ sections, total }: { sections: Section[]; total: number }) {
  const [filter, setFilter] = useState('');
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1);
      setFilter(sections.some((s) => s.id === hash) ? hash : '');
    };
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, [sections]);
  return (
    <section className="studio-section">
      <div className="studio-title-row">
        <h2 className="studio-heading">
          <LayoutGrid />
          {w.directory}
        </h2>
        <small>{w.count(total)}</small>
      </div>
      <nav className="studio-filters" aria-label={w.directory}>
        {[{ id: '', label: w.all, mark: undefined }, ...sections].map((g) => (
          <a
            key={g.id}
            href={g.id ? '#' + g.id : '#directory'}
            aria-current={filter === g.id ? 'true' : undefined}
            onClick={(e) => {
              if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
              e.preventDefault();
              setFilter(g.id);
              history.pushState(null, '', g.id ? '#' + g.id : location.pathname);
            }}
          >
            {g.mark ? <ToolMark id={g.mark} size="xs" /> : g.id ? <Zap /> : <LayoutGrid />}
            {g.label}
          </a>
        ))}
      </nav>
      <div className="studio-directory" id="directory">
        {sections.map((g) => (
          <section key={g.id} id={g.id} hidden={!!filter && filter !== g.id} aria-label={g.label}>
            {g.content}
          </section>
        ))}
      </div>
    </section>
  );
}
