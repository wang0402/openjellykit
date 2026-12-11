import type { ReactNode } from 'react';
import { LayoutGrid, Zap } from './icons';
import { DirectoryFilters } from './DirectoryFilters';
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
      <DirectoryFilters links={links} sections={sections} label={w.directory} />
    </section>
  );
}
