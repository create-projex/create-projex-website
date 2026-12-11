import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import CopyButton from '@/components/CopyButton';
import JsonLd from '@/components/JsonLd';
import { Accordion, Container, Eyebrow, IconTile } from '@/components/ui';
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

/** Renders `code` spans written with backticks in the FAQ copy. */
function withCode(text: string) {
  return text
    .split('`')
    .map((part, i) =>
      i % 2 === 1 ? (
        <code key={i} className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[13px] text-text">
          {part}
        </code>
      ) : (
        part
      ),
    );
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
    <article>
      <JsonLd data={jsonLd} />

      <Container className="pb-8 pt-10 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-text-secondary">
          <Link href="/" className="font-bold hover:text-text">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/templates" className="font-bold hover:text-text">Templates</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page" className="text-text">{seo.h1}</span>
        </nav>

        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <header className="min-w-0">
            <div className="mb-5">
              <IconTile icon={template.icon} />
            </div>
            <Eyebrow>Template</Eyebrow>
            <h1 className="text-4xl leading-[1.08] sm:text-5xl">{seo.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-text-secondary">{seo.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {template.tags.map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          <section aria-labelledby="generate" className="min-w-0">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-x-6 -bottom-4 top-8 -z-10 rounded-full bg-primary/25 blur-3xl"
              />
              <div className="card p-5">
                <h2 id="generate" className="text-lg">
                  Generate it with one command
                </h2>
                <div className="terminal mt-4 flex items-start justify-between gap-3">
                  <span className="min-w-0">
                    <span className="text-[#9cafac]">$</span> <span className="text-[#5eead4]">{command}</span>
                  </span>
                  <CopyButton text={command} variant="ghost" ariaLabel="Copy command" />
                </div>
                <p className="mt-4 text-sm text-text-secondary">
                  Add <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[13px]">--yes</code>{' '}
                  to accept defaults, or run{' '}
                  <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[13px]">
                    create-projex templates info {template.id}
                  </code>{' '}
                  to see every option.{' '}
                  <Link href="/#docs" className="font-bold text-primary-text underline">
                    Read the CLI docs
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>
        </div>
      </Container>

      <Container className="py-8">
        <div className="grid gap-5 md:grid-cols-2">
          <section aria-labelledby="features" className="card p-6">
            <h2 id="features" className="text-xl">
              What&apos;s included
            </h2>
            <ul className="mt-4 space-y-3">
              {template.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-text-secondary">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="use-cases" className="card p-6">
            <h2 id="use-cases" className="text-xl">
              Good for
            </h2>
            <ul className="mt-4 space-y-3">
              {seo.useCases.map((u) => (
                <li key={u} className="flex items-start gap-3 text-text-secondary">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {u}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>

      <Container className="py-8">
        <section aria-labelledby="faq" className="max-w-3xl">
          <h2 id="faq" className="mb-5 text-2xl sm:text-3xl">
            {seo.h1}: frequently asked questions
          </h2>
          <Accordion items={seo.faq.map((f) => ({ q: f.question, a: withCode(f.answer) }))} />
        </section>
      </Container>

      <Container className="py-8">
        <section aria-labelledby="more-templates">
          <h2 id="more-templates" className="mb-5 text-2xl sm:text-3xl">
            More templates
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((t) => (
              <li key={t.id}>
                <Link
                  href={`/templates/${t.slug}`}
                  className="card flex h-full items-start gap-3 p-4 transition hover:border-primary/50"
                >
                  <IconTile icon={t.icon} size={18} />
                  <span>
                    <span className="flex items-center gap-1.5 font-bold">
                      {t.seo.h1}
                      <ArrowRight size={14} aria-hidden="true" className="text-primary-text" />
                    </span>
                    <span className="mt-1 block text-sm text-text-secondary">{t.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-text-secondary">
            create-projex is free and open source on{' '}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary-text underline"
            >
              GitHub
            </a>
            .
          </p>
        </section>
      </Container>
    </article>
  );
}
