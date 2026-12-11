import { RailLink, WorkspaceNavigationClient } from './WorkspaceNavigationClient';

import {
  FolderOpen,
  House,
  Menu,
  ShieldCheck,
  X,
  ChevronRight,
  History,
  Search,
  Star,
} from './icons';
import type { ReactNode } from 'react';
import { categories } from '@/content/categories';
import { siteConfig } from '@/site.config';
import { CategoryMark } from './CategoryIcon';
import { Link } from './Link';
import { LogoMark } from './Logo';
import { workspace as w, categoryNames } from '@/strings/site/workspace';

export function WorkspaceNav({ counts, actions }: { counts: number[]; actions: ReactNode }) {
  function navLink(path: string, title: string, icon: ReactNode, count?: number) {
    return (
      <RailLink key={path} path={path}>
        {icon}
        <span>{title}</span>
        {count !== undefined && <small>{count}</small>}
      </RailLink>
    );
  }
  const rail = (
    <div className="studio-rail-inner" lang="zh-CN">
      <Link className="studio-brand" href="/">
        <LogoMark />
        {siteConfig.name}
      </Link>
      <button
        type="button"
        aria-keyshortcuts="Control+k Meta+k /"
        data-palette-trigger
        className="studio-find"
      >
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
    <WorkspaceNavigationClient
      rail={rail}
      labels={{ categories: w.categories, close: w.close, menu: w.menu }}
      closeIcon={<X />}
      menuIcon={<Menu />}
      home={
        <Link href="/" className="studio-crumb">
          <House />
          {w.home}
        </Link>
      }
      crumbs={Object.fromEntries(
        categories.map((c) => [
          c.id,
          <span key={c.id} className="studio-crumb">
            <ChevronRight />
            <Link href={'/' + c.id + '/'} className="studio-crumb">
              <CategoryMark id={c.id} size="sm" />
              {categoryNames[c.id]}
            </Link>
          </span>,
        ]),
      )}
      actions={
        <>
          <button
            type="button"
            className="bar-search"
            aria-keyshortcuts="Control+k Meta+k /"
            data-palette-trigger
            aria-label={w.search}
          >
            <Search />
          </button>
          {actions}
        </>
      }
    />
  );
}
