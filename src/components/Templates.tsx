import Link from 'next/link';
import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import CopyButton from './CopyButton';
import { Container, IconTile, SectionHeader, TextLink } from './ui';
import { templates, installCommand } from '@/data/templates';
import { GITHUB_URL } from '@/lib/site';

export function TemplateGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {templates.map((template) => (
        <article
          key={template.id}
          className={`card flex flex-col overflow-hidden ${template.popular ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="flex-1 p-6">
            <div className="mb-4 flex items-start justify-between gap-3">
              <IconTile icon={template.icon} />
              <div className="flex flex-wrap justify-end gap-2">
                {template.popular && (
                  <span className="chip">
                    <Star size={12} aria-hidden="true" className="text-primary-text" />
                    Popular
                  </span>
                )}
                {template.isNew && <span className="chip text-primary-text">New</span>}
              </div>
            </div>

            <h3 className="text-xl">
              <Link href={`/templates/${template.slug}`} className="hover:text-primary-text">
                {template.name}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{template.description}</p>

            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
              {template.tags.map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>

            <ul className="mt-5 space-y-2">
              {template.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-border bg-bg/60 p-4">
            <div className="terminal mb-3 !p-3 text-xs">
              <span className="text-[#9cafac]">$</span> {installCommand(template)}
            </div>
            <div className="flex gap-2">
              <CopyButton
                text={`${installCommand(template)} --yes`}
                label="Copy command"
                ariaLabel={`Copy ${template.name} command`}
                className="flex-1"
              />
              <Link href={`/templates/${template.slug}`} className="btn-outline">
                Details
                <span className="sr-only"> about {template.name}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function RequestTemplateCta() {
  return (
    <div className="mt-12 text-center">
      <p className="mb-4 text-text-secondary">
        Can&apos;t find what you&apos;re looking for? We&apos;re always adding new templates.
      </p>
      <a
        href={`${GITHUB_URL}/discussions`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-outline"
      >
        Request a template
        <ExternalLink size={16} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function Templates() {
  return (
    <section id="templates" className="scroll-mt-20">
      <Container className="py-14">
        <SectionHeader
          eyebrow="Templates"
          title="Choose your starting point"
          lead={`${templates.length} production-ready templates built with modern technologies and best practices.`}
        />
        <TemplateGrid />
        <div className="mt-8 text-center">
          <TextLink href="/templates">See every template</TextLink>
        </div>
      </Container>
    </section>
  );
}
