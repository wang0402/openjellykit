import type { Metadata } from 'next';
import { getCategory, type CategoryId } from '@/content/categories';
import { groupTools } from '@/content/category-groups';
import { toolId } from '@/lib/tool-path';
import { absoluteUrl, siteConfig } from '@/site.config';
import { FeaturedTools, WorkspaceCover } from './WorkspaceCover';
import { WorkspaceDirectory } from './WorkspaceDirectory';
import { workspace as w } from '@/strings/site/workspace';
import {
  breadcrumbSchema,
  JsonLd,
  ORGANIZATION_ID,
  organizationSchema,
  WEBSITE_ID,
} from './JsonLd';
import { pageMetadata } from './metadata';
import { presetToolsInCategory, primaryToolsInCategory, toolsInCategory } from './registry';
import { ToolList } from './ToolList';
import { s } from '@/strings/site/pages';

export function categoryMetadata(id: CategoryId): Metadata {
  const category = getCategory(id);
  const count = toolsInCategory(id).length;
  return pageMetadata({
    title: s.categoryMetaTitle(category.label),
    description: s.categoryMetaDescription(siteConfig.name, category.label, count, category.blurb),
    path: `/${id}/`,
  });
}

export function CategoryPage({ id }: { id: CategoryId }) {
  const category = getCategory(id);
  const tools = toolsInCategory(id);
  const primary = primaryToolsInCategory(id);
  const presets = presetToolsInCategory(id);
  const groups = groupTools(id, primary);
  const sections = groups.map((group) => ({
    id: group.id,
    label: (id === 'pdf' && w.pdfGroups[group.id]) || group.label,
    mark: group.tools[0] ? toolId(group.tools[0]) : undefined,
    content: <ToolList tools={group.tools} columns={2} withFavorites />,
  }));
  if (presets.length)
    sections.push({
      id: 'presets',
      label: w.presets,
      mark: undefined,
      content: <ToolList tools={presets} columns={2} withFavorites />,
    });
  const url = absoluteUrl('/' + id + '/');
  return (
    <div className="studio-page">
      <WorkspaceCover category={id} />
      <FeaturedTools category={id} />
      <WorkspaceDirectory sections={sections} total={tools.length} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            organizationSchema(),
            {
              '@type': 'CollectionPage',
              '@id': `${url}#webpage`,
              name: s.tools(category.name),
              description: category.description,
              url,
              inLanguage: siteConfig.locale,
              isPartOf: { '@id': WEBSITE_ID },
              publisher: { '@id': ORGANIZATION_ID },
              mainEntity: {
                '@type': 'ItemList',
                numberOfItems: tools.length,
                itemListElement: tools.map((tool, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: tool.title,
                  url: absoluteUrl(`/${tool.category}/${tool.slug}/`),
                })),
              },
            },
            breadcrumbSchema([
              { name: s.home, path: '/' },
              { name: category.name, path: `/${id}/` },
            ]),
          ],
        }}
      />
    </div>
  );
}
