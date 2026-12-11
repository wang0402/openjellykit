'use client';

import { usePathname } from 'next/navigation';
import { useRef, useState, type ReactNode } from 'react';
import { Link } from './Link';

export function RailLink({ path, children }: { path: string; children: ReactNode }) {
  const section = usePathname().split('/')[1];
  return (
    <Link
      href={path}
      className="studio-navlink"
      aria-current={path === (section ? '/' + section + '/' : '/') ? 'page' : undefined}
    >
      {children}
    </Link>
  );
}

export function WorkspaceNavigationClient({
  rail,
  crumbs,
  home,
  actions,
  closeIcon,
  menuIcon,
  labels,
}: {
  rail: ReactNode;
  crumbs: Record<string, ReactNode>;
  home: ReactNode;
  actions: ReactNode;
  closeIcon: ReactNode;
  menuIcon: ReactNode;
  labels: { categories: string; close: string; menu: string };
}) {
  const current = usePathname().split('/')[1] ?? '';
  const [opened, setOpened] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  function dismiss() {
    drawer.current?.close();
    opener.current?.focus({ preventScroll: true });
  }
  return (
    <>
      <aside className="studio-rail">{rail}</aside>
      <dialog
        id="workspace-navigation"
        ref={drawer}
        className="studio-drawer"
        aria-label={labels.categories}
        onClose={() => setOpened(false)}
        onCancel={(event) => {
          event.preventDefault();
          dismiss();
        }}
        onClick={(event) => {
          if (event.target === drawer.current) dismiss();
          else if (
            event.target instanceof Element &&
            event.target.closest('a,[data-palette-trigger]')
          )
            drawer.current?.close();
        }}
      >
        <button type="button" className="drawer-close" aria-label={labels.close} onClick={dismiss}>
          {closeIcon}
        </button>
        {opened && rail}
      </dialog>
      <header className="studio-bar">
        <button
          ref={opener}
          className="drawer-open"
          type="button"
          aria-label={labels.menu}
          aria-haspopup="dialog"
          aria-controls="workspace-navigation"
          onClick={() => {
            setOpened(true);
            drawer.current?.showModal();
          }}
        >
          {menuIcon}
        </button>
        {home}
        {crumbs[current]}
        <div className="studio-actions">{actions}</div>
      </header>
    </>
  );
}
