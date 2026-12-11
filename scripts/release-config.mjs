import { createRequire } from 'node:module';
import { isIP } from 'node:net';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { exportPages, linkHref, metaContent } from './site-health.mjs';

export function releaseConfig(env) {
  const url = URL.parse(env.NEXT_PUBLIC_SITE_URL ?? '');
  const domain = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/i;
  const validHost = (host) =>
    domain.test(host) && !isIP(host) && !/(?:^|\.)(?:localhost|local|internal)$/i.test(host);
  if (
    !url ||
    url.protocol !== 'https:' ||
    !validHost(url.hostname) ||
    url.origin !== env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  )
    throw new Error('Set NEXT_PUBLIC_SITE_URL to the public HTTPS origin.');
  const email = env.NEXT_PUBLIC_CONTACT_EMAIL ?? '';
  const [local, host] = email.split('@');
  if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+$/i.test(email) ||
    !validHost(host) ||
    /^\.|\.$|\.\./.test(local)
  )
    throw new Error('Set NEXT_PUBLIC_CONTACT_EMAIL to the contact mailbox.');
  if (env.NEXT_PUBLIC_ALLOW_INDEXING !== 'true')
    throw new Error('Set NEXT_PUBLIC_ALLOW_INDEXING=true for the public release.');
  return { origin: url.origin, email };
}

export function verifyRelease(out, { origin, email }) {
  const read = (name) => readFileSync(join(out, name), 'utf8');
  const robots = read('robots.txt');
  if (
    !/^Allow: \/\s*$/im.test(robots) ||
    /^Disallow: \/\s*$/im.test(robots) ||
    !robots.split(/\r?\n/).includes('Sitemap: ' + origin + '/sitemap.xml')
  )
    throw new Error('Release robots.txt does not allow the public sitemap.');
  const locations = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1],
  );
  if (!locations.includes(origin + '/') || locations.some((url) => new URL(url).origin !== origin))
    throw new Error('Unexpected sitemap origin.');
  for (const [route, file] of exportPages(out)) {
    const html = readFileSync(file, 'utf8');
    if (linkHref(html, 'canonical') !== origin + route)
      throw new Error('Unexpected canonical on ' + route);
    if (locations.includes(origin + route) && /noindex/i.test(metaContent(html, 'robots')))
      throw new Error('Indexing blocked on ' + route);
    if (['/terms/', '/contact/'].includes(route) && !html.includes('href="mailto:' + email + '"'))
      throw new Error('Wrong contact address on ' + route);
  }
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  // Resolve the dotenv reader from Next so the guard and the static export see identical values.
  const require = createRequire(import.meta.url);
  const requireFromNext = createRequire(require.resolve('next/package.json'));
  requireFromNext('@next/env').loadEnvConfig(process.cwd(), false);
  if (process.env.PUBLIC_RELEASE === '1' || process.env.VERCEL_ENV === 'production') {
    const config = releaseConfig(process.env);
    if (process.argv[2] === '--verify') verifyRelease('out', config);
  }
}
