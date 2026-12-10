import { siteConfig } from '@/site.config';

/** The site mark: a stack of folded sheets. Original artwork. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="var(--accent)" />
      <path
        d="M6 8.5 12 5l6 3.5-6 3.5z M6 12l6 3.5 6-3.5 M6 15.5l6 3.5 6-3.5"
        fill="none"
        stroke="var(--on-accent)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <LogoMark className="size-7" />
      {/* Below 320 px (a phone at a large page zoom) the header has room for the mark alone. */}
      <span className="text-[15px] font-semibold tracking-tight text-ink max-[20rem]:hidden">
        {siteConfig.name}
      </span>
    </span>
  );
}
