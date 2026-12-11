'use client';

import { useEffect, useState, type ReactNode } from 'react';

export function DirectoryFilters({
  label,
  links,
  sections,
}: {
  label: string;
  links: { id: string; content: ReactNode }[];
  sections: { id: string; label: string; content: ReactNode }[];
}) {
  const [filter, setFilter] = useState('');
  useEffect(() => {
    const sync = () => setFilter(location.hash.slice(1));
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);
  const active = sections.some((section) => section.id === filter) ? filter : '';
  return (
    <>
      <nav className="studio-filters" aria-label={label}>
        {links.map((link) => (
          <a
            key={link.id}
            href={'#' + (link.id || 'directory')}
            aria-current={active === link.id ? 'true' : undefined}
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              const url = link.id ? '#' + link.id : location.pathname + location.search;
              if (active !== link.id) history.pushState(null, '', url);
              setFilter(link.id);
            }}
          >
            {link.content}
          </a>
        ))}
      </nav>
      <div className="studio-directory" id="directory">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            hidden={!!active && active !== section.id}
            aria-label={section.label}
          >
            {section.content}
          </section>
        ))}
      </div>
    </>
  );
}
