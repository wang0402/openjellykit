'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { useStore } from '@/ui/store-hooks';
import { toast } from '@/ui/toast';
import { favoritesStore, isFavorite, recordVisit, toggleFavorite, type Pinned } from './user-data';

/** Adds the tool to "recently used" when its page is opened. Renders nothing. */
export function VisitRecorder({ id, title }: Pinned) {
  useEffect(() => {
    recordVisit({ id, title });
  }, [id, title]);
  return null;
}

export function FavoriteControl({
  id,
  title,
  compact = false,
  icon,
  words,
}: Pinned & {
  compact?: boolean;
  icon: ReactNode;
  words: { favorite: string; favorited: string; added: string; removed: string };
}) {
  const favorites = useStore(favoritesStore);
  const active = isFavorite(favorites, id);
  // The star arrives only when it is pressed, never when the page opens on a favorite.
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="button"
      aria-label={compact ? (active ? words.favorited : words.favorite) + ' · ' + title : undefined}
      aria-pressed={active}
      onClick={() => {
        const added = toggleFavorite({ id, title });
        setPressed(true);
        toast(added ? words.added : words.removed, { tone: 'ok' });
      }}
      className={cx(
        compact && 'studio-star',
        'inline-flex h-9 shrink-0 press items-center gap-1.5 rounded-md border px-3 text-[13px] font-medium',
        active
          ? 'border-accent-line bg-accent-soft text-ink'
          : 'border-field bg-surface text-ink-soft shadow-lift hover:bg-sunken hover:text-ink',
      )}
    >
      <span
        data-favorite-icon=""
        className={cx(
          'inline-flex',
          active && 'text-accent [&>svg]:fill-current',
          active && pressed && 'animate-star',
        )}
      >
        {icon}
      </span>
      {!compact && <span>{active ? words.favorited : words.favorite}</span>}
    </button>
  );
}
