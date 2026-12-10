import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CopyButton from '@/components/CopyButton';
import JsonLd from '@/components/JsonLd';
import { getTemplateBySlug, installCommand, templates } from '@/data/templates';
import { AUTHOR, CLI_VERSION, GITHUB_URL, NPM_URL, SITE_NAME, SITE_URL } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) return {};
  const url = `/templates/${template.slug}`;
  return {
    title: template.seo.title,
    description: template.seo.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: template.seo.title,
      description: template.seo.metaDescription,
      siteName: SITE_NAME,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: template.seo.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: template.seo.title,
      description: template.seo.metaDescription,
      images: ['/og-image.png'],
    },
  };
}

export default async function TemplatePage({ params }: PageProps) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  const { seo } = template;
  const pageUrl = `${SITE_URL}/templates/${template.slug}`;
  const command = installCommand(template);
  const others = templates.filter((t) => t.id !== template.id);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Templates', item: `${SITE_URL}/templates` },
          { '@type': 'ListItem', position: 3, name: seo.h1, item: pageUrl },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        name: `${seo.h1} (${SITE_NAME} template)`,
        description: seo.metaDescription,
        url: pageUrl,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Windows, macOS, Linux',
        softwareVersion: CLI_VERSION,
        downloadUrl: NPM_URL,
        author: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.url },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        featureList: template.features,
      },
      {
        '@type': 'FAQPage',
        mainEntity: seo.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer.replace(/`/g, '') },
        })),
      },
    ],
  };

  return (
    <article className="py-16">
      <JsonLd data={jsonLd} />
      <div className="container-max section-padding" style={{ maxWidth: '56rem' }}>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover-text-primary-600">Home</Link>
          {' / '}
          <Link href="/templates" className="hover-text-primary-600">Templates</Link>
          {' / '}
          <span aria-current="page" className="text-gray-700">{seo.h1}</span>
        </nav>

        <header className="mb-12">
          <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${template.color} text-white mb-6`}>
            <template.icon className="h-6 w-6" />
          </div>
          <h1 className="text-4xl lg-text-5xl font-bold text-gray-900 mb-6">{seo.h1}</h1>
          <p className="text-xl text-gray-600 leading-relaxed">{seo.intro}</p>
          <ul className="flex flex-wrap gap-2 mt-4" aria-label="Technologies">
            {template.tags.map((tag) => (
              <li key={tag} className="tag-center px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                {tag}
              </li>
            ))}
          </ul>
        </header>

        <section className="mb-12" aria-labelledby="generate">
          <h2 id="generate" className="text-2xl font-bold text-gray-900 mb-4">
            Generate it with one command
          </h2>
          <div className="code-block relative">
            <div className="font-mono">
              <span className="text-gray-400">$</span>{' '}
              <span className="text-secondary-400">{command}</span>
            </div>
            <CopyButton
              text={command}
              label="Copy command"
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              Copy
            </CopyButton>
          </div>
          <p className="text-gray-600 mt-4">
            Add <code>--yes</code> to accept defaults, or run{' '}
            <code>create-projex templates info {template.id}</code> to see every option.{' '}
            <Link href="/#docs" className="text-primary-600">Read the CLI docs</Link>.
          </p>
        </section>

        <section className="mb-12" aria-labelledby="features">
          <h2 id="features" className="text-2xl font-bold text-gray-900 mb-4">What&apos;s included</h2>
          <ul className="space-y-4">
            {template.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-gray-700">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0"></div>
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12" aria-labelledby="use-cases">
          <h2 id="use-cases" className="text-2xl font-bold text-gray-900 mb-4">Good for</h2>
          <ul className="space-y-4">
            {seo.useCases.map((u) => (
              <li key={u} className="flex items-start gap-3 text-gray-700">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary-500 mt-2 flex-shrink-0"></div>
                {u}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12" aria-labelledby="faq">
          <h2 id="faq" className="text-2xl font-bold text-gray-900 mb-6">
            {seo.h1}: frequently asked questions
          </h2>
          <div className="space-y-6">
            {seo.faq.map((f) => (
              <div key={f.question}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.question}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {f.answer.split('`').map((part, i) =>
                    i % 2 === 1 ? <code key={i}>{part}</code> : part,
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="more-templates" className="pt-8 border-t border-gray-200">
          <h2 id="more-templates" className="text-2xl font-bold text-gray-900 mb-4">More templates</h2>
          <ul className="grid grid-cols-1 gap-3">
            {others.map((t) => (
              <li key={t.id}>
                <Link href={`/templates/${t.slug}`} className="text-primary-600 font-medium">
                  {t.seo.h1}
                </Link>
                <span className="text-gray-600"> – {t.description}</span>
              </li>
            ))}
          </ul>
          <p className="text-gray-600 mt-4">
            create-projex is free and open source on{' '}
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-primary-600">GitHub</a>.
          </p>
        </section>
      </div>
    </article>
  );
}
