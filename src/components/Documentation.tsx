import type { ReactNode } from 'react';
import { ChevronDown, Cog, FileText, SquareTerminal } from 'lucide-react';
import CopyButton from './CopyButton';
import { Container, SectionHeader } from './ui';
import { commands, globalOptions, templateOptions } from '@/data/docs';

/** Native <details> section: no JavaScript, and the content stays in the HTML for crawlers. */
function DocSection({
  title,
  icon: Icon,
  open,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <details open={open} className="card group overflow-hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3">
          <Icon size={20} className="text-primary-text" />
          <h3 className="text-lg">{title}</h3>
        </span>
        <ChevronDown size={20} aria-hidden="true" className="text-text-secondary transition group-open:rotate-180" />
      </summary>
      <div className="border-t border-border p-5">{children}</div>
    </details>
  );
}

function OptionsTable({
  rows,
  secondColumn,
}: {
  rows: { flag: string; description: string; type?: string; default?: string }[];
  secondColumn: 'type' | 'default';
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="py-3 pr-4 font-bold">Option</th>
            <th className="py-3 pr-4 font-bold">{secondColumn === 'type' ? 'Type' : 'Default'}</th>
            <th className="py-3 font-bold">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const value = secondColumn === 'type' ? row.type : row.default;
            return (
              <tr key={`${row.flag}-${i}`} className="border-b border-border/60 align-top">
                <td className="whitespace-nowrap py-3 pr-4 font-mono text-[13px] text-primary-text">{row.flag}</td>
                <td className="py-3 pr-4">{value && <span className="chip">{value}</span>}</td>
                <td className="py-3 text-text-secondary">{row.description}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function Documentation() {
  return (
    <section id="docs" className="scroll-mt-20">
      <Container className="py-14">
        <SectionHeader
          eyebrow="Documentation"
          title="Everything about the CLI"
          lead="From basic usage to advanced configuration options."
        />

        <div className="mx-auto max-w-4xl space-y-4">
          <DocSection title="Commands" icon={SquareTerminal} open>
            <div className="space-y-8">
              {commands.map((command) => (
                <div key={command.name}>
                  <h4 className="font-sans text-base font-bold">{command.name}</h4>
                  <p className="mt-1 text-sm text-text-secondary">{command.description}</p>
                  <div className="terminal mt-3 flex items-center justify-between gap-3">
                    <span>{command.usage}</span>
                    <CopyButton text={command.usage} variant="ghost" ariaLabel={`Copy ${command.name} usage`} />
                  </div>
                  {command.examples && (
                    <div className="mt-3">
                      <p className="mb-2 text-sm font-bold">Examples</p>
                      <ul className="space-y-2">
                        {command.examples.map((example) => (
                          <li
                            key={example}
                            className="flex items-center justify-between gap-3 rounded-xl border border-border bg-bg px-3 py-2"
                          >
                            <code className="overflow-x-auto font-mono text-[13px]">{example}</code>
                            <CopyButton
                              text={example}
                              variant="outline"
                              ariaLabel={`Copy ${example}`}
                              className="!h-8 !w-8 shrink-0 !p-0"
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </DocSection>

          <DocSection title="Global options" icon={Cog}>
            <OptionsTable rows={globalOptions} secondColumn="type" />
          </DocSection>

          <DocSection title="Template-specific options" icon={FileText}>
            <p className="mb-5 text-text-secondary">
              These options are available for specific templates and can be passed via CLI or answered
              interactively.
            </p>
            <OptionsTable rows={templateOptions} secondColumn="default" />
          </DocSection>

          <DocSection title="System requirements" icon={Cog}>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { name: 'Node.js', value: '≥18.17.0' },
                { name: 'npm', value: '≥8.0.0' },
                { name: 'Git', value: 'Optional' },
              ].map(({ name, value }) => (
                <div key={name} className="rounded-xl bg-surface-muted p-5 text-center">
                  <div className="font-heading text-xl font-bold text-primary-text">{name}</div>
                  <div className="mt-1 text-sm text-text-secondary">{value}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <h4 className="font-sans text-base font-bold">User config (~/.projexrc)</h4>
              <p className="mb-4 mt-1 text-sm text-text-secondary">
                Create <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[13px]">~/.projexrc</code>{' '}
                to store personal defaults, so you never type your name or GitHub handle again.
              </p>
              <pre className="terminal">{`{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "github": "janedoe",
  "linkedin": "janedoe",
  "packageManager": "pnpm"
}`}</pre>
            </div>
          </DocSection>
        </div>
      </Container>
    </section>
  );
}
