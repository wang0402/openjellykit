import { FolderOpen } from 'lucide-react';
import type { Metadata } from 'next';
import { categories, categoryHues } from '@/content/categories';
import { categoryExampleIds } from '@/content/popular';
import { toolPath, toolId } from '@/lib/tool-path';
import { absoluteUrl, siteConfig } from '@/site.config';
import { CategoryMark } from '@/site/CategoryIcon';
import { FeaturedTools } from '@/site/WorkspaceCover';
import { HomeHero } from '@/site/HomeHero';
import { ArrowRight, History, Star } from '@/site/icons';
import { JsonLd, ORGANIZATION_ID, organizationSchema, WEBSITE_ID } from '@/site/JsonLd';
import { Link } from '@/site/Link';
import { pageMetadata } from '@/site/metadata';
import { HomePins } from '@/site/PinnedTools';
import { exampleTools, toolCount } from '@/site/registry';
import { s } from '@/strings/site/pages';
import { toolLabels } from '@/strings/site/tool-labels';
import { categoryNames, workspace as w } from '@/strings/site/workspace';
import { ToolMark } from '@/ui/ToolMark';
const HOME_TOOL_COUNT = toolCount();
const HOME_TITLE = s.homeTitle(siteConfig.name, siteConfig.tagline);
const HOME_DESCRIPTION = siteConfig.description;
/** The home page's structured data says what the site is and, when a namesake exists, what it is not. */
const HOME_SCHEMA_DESCRIPTION =
  siteConfig.namesake && siteConfig.independenceNote
    ? `${siteConfig.description} ${siteConfig.independenceNote}`
    : siteConfig.description;

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: '/',
  absoluteTitle: true,
});

export default function HomePage() {
  const total = HOME_TOOL_COUNT;
  const homeUrl = absoluteUrl('/');

  return (
    <>
      <div className="studio-page">
        <HomeHero toolCount={total} />
        <FeaturedTools />
        <HomePins
          hues={categoryHues}
          favoritesIcon={<Star aria-hidden="true" />}
          recentIcon={<History aria-hidden="true" />}
          words={{
            yourTools: w.workspace,
            favorites: w.favorites,
            recent: w.recent,
          }}
        />

        <section className="studio-section home-directory" aria-label={w.browse}>
          <div className="studio-title-row">
            <h2 className="studio-heading" id="categories-heading">
              <FolderOpen />
              {w.browse}
            </h2>
            <Link href="/tools/" className="home-all">
              {w.allTools(total)}
              <ArrowRight />
            </Link>
          </div>
          <table>
            <caption className="sr-only">{w.browse}</caption>
            <thead className="sr-only">
              <tr>
                <th>{w.categories}</th>
                <th>{w.samples}</th>
                <th>{w.total}</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id}>
                  <th scope="row">
                    <Link href={'/' + c.id + '/'}>
                      <CategoryMark id={c.id} />
                      {categoryNames[c.id]}
                      <ArrowRight />
                    </Link>
                  </th>
                  <td className="home-examples">
                    {exampleTools(c.id, categoryExampleIds[c.id]).map((t) => (
                      <Link key={t.slug} href={toolPath(t)}>
                        <ToolMark id={toolId(t)} size="xs" />
                        {toolLabels[toolId(t)] ?? t.title}
                      </Link>
                    ))}
                  </td>
                  <td className="home-count">{toolCount(c.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            organizationSchema(),
            {
              '@type': 'WebSite',
              '@id': WEBSITE_ID,
              name: siteConfig.name,
              alternateName: [...siteConfig.alternateNames],
              url: homeUrl,
              description: HOME_SCHEMA_DESCRIPTION,
              inLanguage: siteConfig.locale,
              publisher: { '@id': ORGANIZATION_ID },
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: `${homeUrl}?q={search_term_string}`,
                },
                'query-input': 'required name=search_term_string',
              },
            },
            {
              '@type': 'WebApplication',
              '@id': absoluteUrl('/#app'),
              name: HOME_TITLE,
              url: homeUrl,
              description: HOME_SCHEMA_DESCRIPTION,
              inLanguage: siteConfig.locale,
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'Any',
              isAccessibleForFree: true,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              featureList: categories.map((category) => `${category.name}: ${category.blurb}`),
              isPartOf: { '@id': WEBSITE_ID },
              publisher: { '@id': ORGANIZATION_ID },
            },
            {
              '@type': 'ItemList',
              name: s.browseByCategory,
              numberOfItems: categories.length,
              itemListElement: categories.map((category, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: category.name,
                description: category.blurb,
                url: absoluteUrl(`/${category.id}/`),
              })),
            },
          ],
        }}
      />
    </>
  );
}
