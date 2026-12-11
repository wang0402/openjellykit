import { siteConfig } from '@/site.config';
import { Link } from './Link';
import { LogoMark } from './Logo';
import { footerLinks } from '@/strings/site/workspace';

export function SiteFooter() {
  return (
    <footer className="workspace-footer">
      <Link href="/" className="footer-name">
        <LogoMark />
        {siteConfig.name}
      </Link>
      <nav aria-label={footerLinks.label}>
        {footerLinks.items.map(([href, label]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
