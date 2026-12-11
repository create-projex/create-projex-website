'use client';

import { ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { templates } from '@/data/templates';
import { GITHUB_URL } from '@/lib/site';
import { IconTile } from './ui';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { href: '/#features', label: 'Features' },
  { href: '/#getting-started', label: 'Getting started' },
  { href: '/#docs', label: 'Docs' },
];

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Close menus on navigation.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI state when the route changes
    setMenuOpen(false);
    setTemplatesOpen(false);
  }, [pathname]);

  // Close the dropdown on outside click or Escape.
  useEffect(() => {
    if (!templatesOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setTemplatesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setTemplatesOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [templatesOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="create-projex home">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-heading text-lg font-bold text-on-primary"
          >
            P
          </span>
          <span className="font-heading text-lg font-bold tracking-tight">create-projex</span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          <li ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={templatesOpen}
              aria-haspopup="true"
              onClick={() => setTemplatesOpen(!templatesOpen)}
              className="flex items-center gap-1 text-sm font-bold text-text-secondary hover:text-text"
            >
              Templates
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition ${templatesOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {templatesOpen && (
              <div className="absolute left-1/2 top-full z-50 mt-3 w-[34rem] -translate-x-1/2 rounded-card border border-border bg-surface p-3 shadow-card">
                <ul className="grid grid-cols-2 gap-1">
                  {templates.map((t) => (
                    <li key={t.id}>
                      <Link
                        href={`/templates/${t.slug}`}
                        className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-surface-muted"
                      >
                        <IconTile icon={t.icon} size={18} />
                        <span>
                          <span className="block text-sm font-bold">{t.seo.h1}</span>
                          <span className="block text-xs text-text-secondary">{t.name}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/templates"
                  className="mt-2 block rounded-xl border-t border-border px-2.5 pt-3 text-sm font-bold text-primary-text hover:underline"
                >
                  View all templates
                </Link>
              </div>
            )}
          </li>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm font-bold text-text-secondary hover:text-text">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden sm:inline-flex"
          >
            Star on GitHub
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-bg px-4 pb-4 md:hidden">
          <p className="pb-1 pt-4 text-xs font-bold uppercase tracking-[0.14em] text-primary-text">
            Templates
          </p>
          <ul>
            {templates.map((t) => (
              <li key={t.id}>
                <Link href={`/templates/${t.slug}`} className="flex items-center gap-3 py-2.5 font-bold">
                  <IconTile icon={t.icon} size={18} />
                  {t.seo.h1}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-2 border-t border-border pt-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-2.5 font-bold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-3 w-full"
          >
            Star on GitHub
          </a>
        </div>
      )}
    </header>
  );
}
