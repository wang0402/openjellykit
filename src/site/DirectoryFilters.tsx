'use client';

import { useSyncExternalStore, type ReactNode } from 'react';

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}
const current = () => location.hash.slice(1);
const initial = () => '';

export function DirectoryFilterLink({ id, children }: { id: string; children: ReactNode }) {
  const hash = useSyncExternalStore(subscribe, current, initial);
  const selected = id ? hash === id : !hash || hash === 'directory';
  return (
    <a href={'#' + (id || 'directory')} aria-current={selected ? 'true' : undefined}>
      {children}
    </a>
  );
}
