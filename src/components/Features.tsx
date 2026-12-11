import {
  FileDiff,
  Lightbulb,
  Paintbrush,
  Rocket,
  SquareTerminal,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { Container, IconTile, SectionHeader } from './ui';
import { templates } from '@/data/templates';

const features = [
  {
    name: 'Lightning fast',
    description:
      'Local templates for instant scaffolding. No network downloads, no waiting. Get your project up and running in seconds.',
    icon: Zap,
  },
  {
    name: 'Smart prompts',
    description:
      'Guided setup with intelligent defaults and inline validation. The CLI asks the right questions and re-prompts on typos instead of exiting.',
    icon: Lightbulb,
  },
  {
    name: 'Variable templating',
    description:
      'Dynamic file and content generation with {{variable}} substitution and conditional blocks. Customize every aspect of your project structure.',
    icon: Paintbrush,
  },
  {
    name: 'Deploy ready',
    description:
      'Built-in support for Vercel, Netlify, Cloudflare Pages, Railway, and more. Go from development to production with guided instructions.',
    icon: Rocket,
  },
  {
    name: 'Any package manager',
    description:
      'Use npm, yarn, pnpm, or bun: just pass --pm <manager>. The CLI substitutes install commands everywhere, including hooks.',
    icon: SquareTerminal,
  },
  {
    name: 'AI integration',
    description:
      'Built-in Gemini CLI support for generating custom components, sample data, and project customization right after scaffolding.',
    icon: Sparkles,
  },
  {
    name: 'Dry run mode',
    description:
      'Preview every file that would be created with --dry-run before committing. No surprises, no unwanted files.',
    icon: FileDiff,
  },
  {
    name: 'User config (.projexrc)',
    description:
      'Save your name, email, GitHub handle, and preferred package manager in ~/.projexrc. Never type them again.',
    icon: Wrench,
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20">
      <Container className="py-14">
        <SectionHeader
          eyebrow="Features"
          title="Built for developers who value speed"
          lead="Every feature is designed to cut setup time and keep your workflow predictable."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ name, description, icon }) => (
            <div key={name} className="card p-6">
              <div className="mb-4">
                <IconTile icon={icon} />
              </div>
              <h3 className="text-lg">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{description}</p>
            </div>
          ))}
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-5 text-center md:grid-cols-4">
          {[
            { value: String(templates.length), label: 'Templates' },
            { value: '4', label: 'Package managers' },
            { value: '7', label: 'Deploy targets' },
            { value: 'MIT', label: 'Licensed' },
          ].map(({ value, label }) => (
            <div key={label} className="card flex flex-col-reverse p-5">
              <dt className="text-sm text-text-secondary">{label}</dt>
              <dd className="font-heading text-3xl font-bold text-primary-text tabular">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
