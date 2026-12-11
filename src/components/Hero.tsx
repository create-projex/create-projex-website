import Link from 'next/link';
import { ArrowRight, FileSearch, PackageCheck, Zap } from 'lucide-react';
import CopyButton from './CopyButton';
import { Container, Eyebrow } from './ui';
import { BASE_COMMAND, CLI_VERSION } from '@/lib/site';
import { templates } from '@/data/templates';

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <Container className="grid items-center gap-12 pb-16 pt-12 lg:grid-cols-2 lg:pt-20">
        <div className="min-w-0">
          <Eyebrow>
            v{CLI_VERSION} · {templates.length} templates · Free &amp; open source
          </Eyebrow>
          <h1 className="text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
            Scaffold modern web projects in one command.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-text-secondary">
            A fast CLI with guided setup, smart templates and AI assistance. Use it as a portfolio website
            generator, landing page generator or blog site maker, and go from zero to production in
            minutes.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2">
            {[
              { icon: Zap, label: 'No network downloads' },
              { icon: PackageCheck, label: 'npm, yarn, pnpm or bun' },
              { icon: FileSearch, label: '--dry-run preview' },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="chip">
                <Icon size={14} aria-hidden="true" className="text-primary-text" />
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#getting-started" className="btn-primary">
              Get started
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/templates" className="btn-outline">
              Browse templates
            </Link>
          </div>
        </div>

        <div className="relative min-w-0">
          <div
            aria-hidden="true"
            className="absolute inset-x-8 -bottom-6 top-10 -z-10 rounded-full bg-primary/25 blur-3xl"
          />
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-xs font-bold text-text-secondary">Terminal</span>
              <span className="w-12" />
            </div>
            <div className="relative p-4">
              <div className="terminal">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[#9cafac]">$</span>{' '}
                    <span className="text-[#5eead4]">{BASE_COMMAND}</span>
                  </div>
                  <CopyButton text={BASE_COMMAND} variant="ghost" ariaLabel="Copy command" />
                </div>
                <div className="mt-3 text-[13px] text-[#9cafac]">
                  ? Project name: <span className="text-[#e8f0ef]">my-portfolio</span>
                  <br />? Template: <span className="text-[#e8f0ef]">Portfolio Website</span>
                  <br />
                  <br />
                  ✨ Scaffolding project...
                  <br />
                  📦 Installing dependencies...
                  <br />
                  🚀 Ready to deploy!
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
