import type { ReactNode } from 'react';
import { LayoutGrid, Zap } from './icons';
import { DirectoryFilterLink } from './DirectoryFilters';
import { ToolMark } from '@/ui/ToolMark';
import { workspace as w } from '@/strings/site/workspace';

type Section = { id: string; label: string; mark?: string; content: ReactNode };
export function WorkspaceDirectory({ sections, total }: { sections: Section[]; total: number }) {
  const links = [
    {
      id: '',
      content: (
        <>
          <LayoutGrid />
          {w.all}
        </>
      ),
    },
    ...sections.map(({ id, label, mark }) => ({
      id,
      content: (
        <>
          {mark ? <ToolMark id={mark} size="xs" /> : <Zap />}
          {label}
        </>
      ),
    })),
  ];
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
        {links.map((link) => (
          <DirectoryFilterLink key={link.id} id={link.id}>
            {link.content}
          </DirectoryFilterLink>
        ))}
      </nav>
      <div id="directory" className="studio-directory">
        {sections.map((section) => (
          <section key={section.id} id={section.id} aria-label={section.label}>
            {section.content}
          </section>
        ))}
      </div>
    </section>
  );
}
