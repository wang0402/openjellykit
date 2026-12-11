import { s } from '@/strings/site/tool';
import { Star } from './icons';
import { FavoriteControl } from './tool-client';
import type { Pinned } from './user-data';

export function FavoriteButton(props: Pinned & { compact?: boolean }) {
  return (
    <FavoriteControl
      {...props}
      icon={<Star />}
      words={{
        favorite: s.favorite,
        favorited: s.favorited,
        added: s.addedToFavorites,
        removed: s.removedFromFavorites,
      }}
    />
  );
}
