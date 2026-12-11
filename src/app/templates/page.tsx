import type { Metadata } from 'next';
import { TemplateGrid, RequestTemplateCta } from '@/components/Templates';
import JsonLd from '@/components/JsonLd';
import { Container, PageHero } from '@/components/ui';
import { templates } from '@/data/templates';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Project Templates: Portfolio, Landing Page, Blog, SaaS, API & More',
  description:
    'Browse every create-projex template: portfolio website, landing page, blog, Next.js SaaS, Express API, Chrome extension and Electron app. One command each.',
  alternates: { canonical: '/templates' },
};

export default function TemplatesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Templates', item: `${SITE_URL}/templates` },
        ],
      },
      {
        '@type': 'ItemList',
        itemListElement: templates.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: t.seo.h1,
          url: `${SITE_URL}/templates/${t.slug}`,
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Templates"
        title="Website & project templates"
        lead="Generate a portfolio website, landing page, blog, SaaS app, REST API, Chrome extension or Electron app with a single command. Pick a template to see what's included."
      />
      <Container className="pb-8 pt-6">
        <TemplateGrid />
        <RequestTemplateCta />
      </Container>
    </>
  );
}
