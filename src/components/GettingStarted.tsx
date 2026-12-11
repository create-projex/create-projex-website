import { Cog, Play, Rocket, SquareTerminal } from 'lucide-react';
import CopyButton from './CopyButton';
import ExampleTabs, { type Example } from './ExampleTabs';
import { Container, IconTile, SectionHeader } from './ui';
import { BASE_COMMAND } from '@/lib/site';
import { templates } from '@/data/templates';

const steps = [
  {
    id: 1,
    title: 'Install & create',
    description: 'Run the create command to start scaffolding your new project.',
    command: BASE_COMMAND,
    icon: SquareTerminal,
    details: [
      'No global installation required',
      'Always uses the latest version',
      'Works with npm, yarn, pnpm, or bun (--pm flag)',
    ],
  },
  {
    id: 2,
    title: 'Choose a template',
    description: `Select from ${templates.length} curated templates covering web, API, extension, and desktop.`,
    icon: Cog,
    details: [
      'Portfolio React: personal portfolio',
      'Landing Page: product marketing site',
      'Personal Blog: Astro + MDX blog',
      'Next.js SaaS: full-stack app starter',
      'Express API: REST API with Zod',
      'Chrome Extension: MV3 + React',
      'Electron App: cross-platform desktop',
    ],
  },
  {
    id: 3,
    title: 'Customize',
    description: 'Answer guided prompts to personalize your project.',
    icon: Play,
    details: [
      'Project name and description',
      'Personal information (name, email, etc.)',
      'Feature toggles (dark mode, analytics, etc.)',
      'Deployment preferences',
    ],
  },
  {
    id: 4,
    title: 'Deploy',
    description: 'Push to production with built-in deployment support.',
    icon: Rocket,
    details: [
      'Vercel: zero-config deployment',
      'Netlify: Git-based workflows',
      'Cloudflare Pages: edge performance',
    ],
  },
];

const examples: Example[] = [
  {
    title: 'Interactive mode',
    description: 'Guided setup with smart defaults.',
    command: 'npm create projex@latest',
    output: `✨ Welcome to create-projex!
? Project name: › my-awesome-project
? Choose a template: › Portfolio React
? Your full name: › John Doe
? Enable dark mode? › Yes
? Include blog section? › No
? Deployment target: › Vercel

🚀 Creating project...
✅ Project created successfully!`,
  },
  {
    title: 'Non-interactive mode',
    description: 'Perfect for automation and CI/CD.',
    command: `npm create projex@latest -- \\
  --template portfolio-react \\
  --name my-portfolio \\
  --fullName "John Doe" \\
  --deploy vercel \\
  --yes`,
    output: `🚀 Scaffolding portfolio-react template...
📦 Installing dependencies...
🎨 Applying customizations...
✅ Ready to go! Run 'npm run dev' to start.`,
  },
  {
    title: 'Power user mode',
    description: 'Dry-run preview with a custom package manager.',
    command: `npm create projex@latest -- \\
  --template nextjs-saas \\
  --name my-saas \\
  --pm bun \\
  --dry-run`,
    output: `🚀 create-projex

Using template: Next.js SaaS Starter

🔍 Dry run — files that would be created:

→ .env.example
→ .gitignore
→ app/layout.tsx
→ app/page.tsx
→ app/dashboard/page.tsx
→ lib/auth.ts
→ lib/prisma.ts
→ prisma/schema.prisma
→ ... (13 files total)

13 file(s) would be created in ./my-saas
Run without --dry-run to scaffold the project.`,
  },
];

export default function GettingStarted() {
  return (
    <section id="getting-started" className="scroll-mt-20">
      <Container className="py-14">
        <SectionHeader
          eyebrow="Getting started"
          title="From zero to deployed in four steps"
          lead="Our guided setup makes it easy to create professional web projects without the complexity."
        />

        <div className="card mb-10 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl">Quick start</h3>
            <p className="mt-1 text-text-secondary">Get up and running in 30 seconds.</p>
          </div>
          <div className="terminal flex w-full items-center justify-between gap-4 sm:w-auto">
            <span>
              <span className="text-[#9cafac]">$</span> <span className="text-[#5eead4]">{BASE_COMMAND}</span>
            </span>
            <CopyButton text={BASE_COMMAND} variant="ghost" ariaLabel="Copy command" />
          </div>
        </div>

        <ol className="mb-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.id} className="card p-6">
              <div className="mb-4 flex items-center justify-between">
                <IconTile icon={step.icon} />
                <span className="font-heading text-3xl font-bold text-text-secondary/40 tabular">
                  {step.id}
                </span>
              </div>
              <h3 className="text-lg">{step.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{step.description}</p>
              {step.command && (
                <div className="terminal mt-4 !p-2.5 text-xs">{step.command}</div>
              )}
              <ul className="mt-4 space-y-2">
                {step.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {detail}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <h3 className="mb-5 text-2xl">Usage examples</h3>
        <ExampleTabs examples={examples} />
      </Container>
    </section>
  );
}
