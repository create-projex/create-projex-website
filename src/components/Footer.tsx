import Link from 'next/link';
import { templates } from '@/data/templates';
import { AUTHOR, GITHUB_URL, NPM_URL, SITE_NAME } from '@/lib/site';

const COLUMNS = [
  {
    title: 'Templates',
    links: templates.slice(0, 4).map((t) => ({ href: `/templates/${t.slug}`, label: t.seo.h1 })),
  },
  {
    title: 'More templates',
    links: [
      ...templates.slice(4).map((t) => ({ href: `/templates/${t.slug}`, label: t.seo.h1 })),
      { href: '/templates', label: 'All templates' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { href: '/#features', label: 'Features' },
      { href: '/#getting-started', label: 'Getting started' },
      { href: '/#docs', label: 'Documentation' },
    ],
  },
];

const EXTERNAL = [
  { href: GITHUB_URL, label: 'GitHub' },
  { href: NPM_URL, label: 'npm' },
  { href: `${GITHUB_URL}/issues`, label: 'Issues' },
  { href: `${GITHUB_URL}/discussions`, label: 'Discussions' },
  { href: `${GITHUB_URL}/releases`, label: 'Releases' },
  { href: 'https://linkedin.com/in/dhruv-chheda', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-heading text-lg font-bold text-on-primary"
            >
              P
            </span>
            <span className="font-heading text-lg font-bold tracking-tight">{SITE_NAME}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-text-secondary">
            A free, open-source CLI that scaffolds portfolios, landing pages, blogs, APIs and more from
            production-ready templates.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {EXTERNAL.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border px-3.5 py-1.5 text-sm font-bold text-text-secondary hover:text-text"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <h2 className="mb-3 font-sans text-sm font-bold tracking-normal text-text">{c.title}</h2>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-text-secondary hover:text-text">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-text-secondary">
        &copy; {new Date().getFullYear()} {SITE_NAME}. MIT licensed. Made by {AUTHOR.name}.
      </div>
    </footer>
  );
}
