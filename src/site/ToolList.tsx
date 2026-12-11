import { ViewTransition } from 'react';
import { cx } from '@/lib/cx';
import { TITLE_MOVE } from '@/lib/motion';
import { titleMoveName } from '@/lib/motion-nav';
import type { ResolvedTool } from '@/lib/tool';
import { toolPath } from '@/lib/tool-path';
import { ToolMark } from '@/ui/ToolMark';
import { FavoriteButton } from './FavoriteButton';
import { toolLabels } from '@/strings/site/tool-labels';
import { Link } from './Link';

/** A title travels only in a move that started from a card (see Link's `carriesTitle`). */
const TITLE_SHARE = { [TITLE_MOVE]: TITLE_MOVE, default: 'none' };

export type ToolListItem = Pick<ResolvedTool, 'slug' | 'category' | 'title' | 'description'>;

/**
 * A dense index of tools: hairline-ruled cells rather than cards, so a
 * category with fifty tools still scans quickly.
 */
export function ToolList({
  tools,
  columns = 3,
  showCategory = false,
  carriesTitles = true,
  badges,
  withFavorites = false,
  className,
}: {
  tools: readonly ToolListItem[];
  withFavorites?: boolean;
  columns?: 2 | 3;
  showCategory?: boolean;
  /**
   * A short note beside a tool's title, by tool id: on a category page, how many shortcuts open
   * that tool. It is shown only on a card wide enough to keep its title whole.
   */
  badges?: Readonly<Record<string, string>>;
  /**
   * Whether a title travels to the top of the page its card opens. Off for a
   * list shown on a tool's own page, whose titles would otherwise also travel
   * in from the list that was left: one thing moves at a time.
   */
  carriesTitles?: boolean;
  className?: string;
}) {
  return (
    <ul
      className={cx(
        'studio-tool-list grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line shadow-lift grid-ruled',
        columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2',
        className,
      )}
    >
      {tools.map((tool) => (
        <li key={`${tool.category}/${tool.slug}`} className="@container flex min-w-0 bg-surface">
          <Link
            href={toolPath(tool)}
            carriesTitle={carriesTitles}
            className="group go-arrow flex min-w-0 flex-1 flex-col gap-1 px-4 py-3.5 shade hover:bg-accent-soft focus-visible:-outline-offset-2 active:bg-accent-soft"
          >
            <ToolMark id={tool.category + '/' + tool.slug} />
            <span className="studio-row-copy">
              <span className="flex items-center gap-2 pr-4">
                <span className="min-w-0 truncate text-sm font-semibold text-ink">
                  {carriesTitles ? (
                    <ViewTransition
                      name={titleMoveName(tool.category, tool.slug)}
                      share={TITLE_SHARE}
                      default="none"
                    >
                      <span className="inline-block max-w-full truncate align-bottom">
                        {toolLabels[tool.category + '/' + tool.slug] ?? tool.title}
                      </span>
                    </ViewTransition>
                  ) : (
                    (toolLabels[tool.category + '/' + tool.slug] ?? tool.title)
                  )}
                </span>
                {badges?.[`${tool.category}/${tool.slug}`] ? (
                  <span className="hidden shrink-0 rounded-full border border-line px-1.5 font-mono text-2xs text-ink-soft tabular @[21rem]:inline">
                    {badges[`${tool.category}/${tool.slug}`]}
                  </span>
                ) : null}
              </span>
              <span className="line-clamp-2 text-[13px] leading-snug text-ink-soft">
                {showCategory ? tool.category.toUpperCase() + ' · ' : ''}
                {tool.description}
              </span>
            </span>
          </Link>
          {withFavorites && (
            <FavoriteButton
              id={tool.category + '/' + tool.slug}
              title={toolLabels[tool.category + '/' + tool.slug] ?? tool.title}
              compact
            />
          )}
        </li>
      ))}
    </ul>
  );
}
