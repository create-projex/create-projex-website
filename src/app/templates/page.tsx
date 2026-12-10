import type { Metadata } from 'next';
import { TemplateGrid, RequestTemplateCta } from '@/components/Templates';
import JsonLd from '@/components/JsonLd';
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
    <section className="py-20 bg-gray-50">
      <JsonLd data={jsonLd} />
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg-text-5xl font-bold text-gray-900 mb-6">
            Website &amp; Project Templates
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Generate a portfolio website, landing page, blog, SaaS app, REST API, Chrome extension or
            Electron app with a single command. Pick a template to see what&apos;s included.
          </p>
        </div>
        <TemplateGrid />
        <RequestTemplateCta />
      </div>
    </section>
  );
}
