'use client';

import { useEffect, useState, type ReactNode } from 'react';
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
      className={compact ? 'tool-favorite studio-star press' : 'tool-favorite press'}
    >
      <span data-favorite-icon="" className={active && pressed ? 'animate-star' : undefined}>
        {icon}
      </span>
      {!compact && <span>{active ? words.favorited : words.favorite}</span>}
    </button>
  );
}
