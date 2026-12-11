import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-primary-text">{children}</p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mb-12 max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg text-text-secondary">{lead}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <Container className="pb-8 pt-14 sm:pt-20">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className="max-w-3xl text-4xl sm:text-5xl">{title}</h1>
      {lead && <p className="mt-5 max-w-2xl text-lg text-text-secondary">{lead}</p>}
    </Container>
  );
}

/** Tile that holds a lucide icon. */
export function IconTile({
  icon: Icon,
  size = 22,
}: {
  icon: React.ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-muted text-primary-text"
    >
      <Icon size={size} aria-hidden={true} />
    </span>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 font-bold text-primary-text hover:underline">
      {children} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

/** Native <details> accordion: no JavaScript, fully crawlable. */
export function Accordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="divide-y divide-border rounded-card border border-border bg-surface">
      {items.map((it) => (
        <details key={it.q} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
            {it.q}
            <span aria-hidden="true" className="text-xl text-primary-text transition group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="mt-3 text-text-secondary">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
