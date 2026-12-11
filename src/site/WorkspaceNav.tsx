'use client';

import { FolderOpen, House, Menu, ShieldCheck, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useRef, type ReactNode } from 'react';
import { categories, isCategoryId } from '@/content/categories';
import { siteConfig } from '@/site.config';
import { CategoryMark } from './CategoryIcon';
import { ChevronRight, History, Search, Star } from './icons';
import { Link } from './Link';
import { LogoMark } from './Logo';
import { workspace as w, categoryNames } from '@/strings/site/workspace';

export function WorkspaceNav({ counts, actions }: { counts: number[]; actions: ReactNode }) {
  const current = usePathname().split('/')[1] ?? '';
  const drawer = useRef<HTMLDialogElement>(null);
  function close() {
    drawer.current?.close();
  }
  function navLink(path: string, title: string, icon: ReactNode, count?: number) {
    return (
      <Link
        key={path}
        className="studio-navlink"
        href={path}
        onClick={close}
        aria-current={path === (current ? `/${current}/` : '/') ? 'page' : undefined}
      >
        {icon}
        <span>{title}</span>
        {count !== undefined && <small>{count}</small>}
      </Link>
    );
  }
  const rail = (
    <div className="studio-rail-inner" lang="zh-CN">
      <Link className="studio-brand" href="/" onClick={close}>
        <LogoMark />
        {siteConfig.name}
      </Link>
      <button type="button" data-palette-trigger className="studio-find" onClick={close}>
        <Search />
        {w.search}
        <kbd>⌘ K</kbd>
      </button>
      <nav aria-label={w.workspace}>
        {navLink('/', w.home, <House />)}
        {navLink('/favorites/', w.favorites, <Star />)}
        {navLink('/recent/', w.recent, <History />)}
      </nav>
      <div className="studio-navtitle">
        <FolderOpen />
        {w.categories}
      </div>
      <nav aria-label={w.categories}>
        {categories.map((c, i) =>
          navLink(
            '/' + c.id + '/',
            categoryNames[c.id],
            <CategoryMark id={c.id} size="sm" />,
            counts[i],
          ),
        )}
      </nav>
      <div className="studio-rail-foot">
        <ShieldCheck />
        {w.local}
      </div>
    </div>
  );
  return (
    <>
      <aside className="studio-rail">{rail}</aside>
      <dialog
        className="studio-drawer"
        ref={drawer}
        aria-label={w.categories}
        onClick={(e) => {
          if (e.target === drawer.current) close();
        }}
      >
        <button type="button" className="drawer-close" onClick={close} aria-label={w.close}>
          <X />
        </button>
        {rail}
      </dialog>
      <header className="studio-bar">
        <button
          type="button"
          className="drawer-open"
          aria-label={w.menu}
          onClick={() => drawer.current?.showModal()}
        >
          <Menu />
        </button>
        <Link href="/" className="studio-crumb">
          <House />
          {w.home}
        </Link>
        {isCategoryId(current) && (
          <>
            <ChevronRight />
            <Link href={'/' + current + '/'} className="studio-crumb">
              <CategoryMark id={current} size="sm" />
              {categoryNames[current]}
            </Link>
          </>
        )}
        <div className="studio-actions">
          <button type="button" className="bar-search" data-palette-trigger aria-label={w.search}>
            <Search />
          </button>
          {actions}
        </div>
      </header>
    </>
  );
}
