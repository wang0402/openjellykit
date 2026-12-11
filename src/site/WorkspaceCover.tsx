import type { ReactNode } from 'react';
import { Layers, Zap, ArrowUpRight } from './icons';
import type { CategoryId } from '@/content/categories';
import { getCategory } from '@/content/categories';
import { toolId, toolPath } from '@/lib/tool-path';
import { CategoryMark } from './CategoryIcon';
import { Link } from './Link';
import { getToolById, primaryToolsInCategory } from './registry';
import { ToolMark } from '@/ui/ToolMark';
import { toolLabels } from '@/strings/site/tool-labels';
import { categoryNames, workspace as w } from '@/strings/site/workspace';

export function WorkspaceCover({
  category,
  children,
}: {
  category?: CategoryId;
  children?: ReactNode;
}) {
  const meta = category ? getCategory(category) : null;
  const emblem = category ? <CategoryMark id={category} size="sm" /> : <Layers />;
  return (
    <header className={children ? 'studio-cover home-cover' : 'studio-cover'}>
      <div>
        <div className="studio-kicker">
          {emblem}
          {category ? categoryNames[category] : w.workspace}
        </div>
        <h1>
          {category === 'pdf' ? w.pdfStudio : (meta?.name ?? w.title)}
          <em aria-hidden="true">.</em>
        </h1>
        <p>{category === 'pdf' ? w.pdfIntro : (meta?.blurb ?? w.intro)}</p>
        {children}
      </div>
      <svg className="studio-paper" aria-hidden="true" viewBox="0 0 320 196">
        <g transform="translate(9,-7) rotate(-13 170 100)" stroke="#18294b" strokeWidth="2.2">
          <rect x="106" y="47" width="128" height="137" rx="12" fill="#637fe9" />
          <rect x="96" y="39" width="128" height="137" rx="12" fill="#c6d6ff" />
          <path d="M95 28h89l27 28v98q0 12-12 12H95q-12 0-12-12V40q0-12 12-12z" fill="#faf9f2" />
          <path d="M184 28v21q0 8 8 8h19" fill="#b5c5ff" />
          <g
            transform="translate(127 64) scale(2)"
            fill="none"
            stroke="#002fa7"
            strokeWidth="1.6"
            strokeLinejoin="round"
          >
            <path d="m0 8 12-6 12 6-12 6z M0 13l12 6 12-6 M0 18l12 6 12-6" />
          </g>
          <path d="M105 137h40m-40 8h67" strokeWidth="3" />
        </g>
        <g transform="translate(205,123) rotate(8)">
          <rect width="73" height="32" rx="6" fill="#ffdc89" stroke="#15263c" strokeWidth="2" />
          <text
            x="36"
            y="22"
            textAnchor="middle"
            fill="#182135"
            fontSize="16"
            fontFamily="monospace"
            fontWeight="bold"
          >
            {category?.toUpperCase().slice(0, 5) ?? 'FILE'}
          </text>
        </g>
      </svg>
    </header>
  );
}

const pdfPicks = ['pdf/merge-pdf', 'pdf/split-pdf', 'pdf/compress-pdf', 'pdf/sign-pdf'];
const homePicks = [
  'pdf/merge-pdf',
  'image/image-compressor',
  'code/json-formatter',
  'social/qr-code-generator',
];
export function FeaturedTools({ category }: { category?: CategoryId }) {
  const ids =
    category === 'pdf'
      ? pdfPicks
      : category
        ? primaryToolsInCategory(category).slice(0, 4).map(toolId)
        : homePicks;
  return (
    <section className="studio-section">
      <h2 className="studio-heading">
        <Zap />
        {w.quick}
      </h2>
      <div className="studio-tiles">
        {ids.map((id) => {
          const tool = getToolById(id);
          if (!tool) return null;
          return (
            <Link className="studio-tile" key={id} href={toolPath(tool)}>
              <ToolMark id={id} size="xl" />
              <ArrowUpRight className="tile-arrow" />
              <strong>{toolLabels[id] ?? tool.title}</strong>
              <small>{toolLabels[id] ? tool.title : categoryNames[tool.category]}</small>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
