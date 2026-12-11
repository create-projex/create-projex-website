'use client';

import { useState } from 'react';
import CopyButton from './CopyButton';

export interface Example {
  title: string;
  description: string;
  command: string;
  output: string;
}

export default function ExampleTabs({ examples }: { examples: Example[] }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div role="tablist" aria-label="Usage examples" className="mb-6 flex flex-wrap gap-2">
        {examples.map((example, index) => (
          <button
            key={example.title}
            type="button"
            role="tab"
            id={`example-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`example-panel-${index}`}
            onClick={() => setActive(index)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
              active === index
                ? 'border-primary bg-primary text-on-primary'
                : 'border-border bg-surface text-text-secondary hover:text-text'
            }`}
          >
            {example.title}
          </button>
        ))}
      </div>

      {/* Every panel is rendered (inactive ones hidden) so the content stays in the HTML for crawlers. */}
      {examples.map((example, index) => (
        <div
          key={example.title}
          role="tabpanel"
          id={`example-panel-${index}`}
          aria-labelledby={`example-tab-${index}`}
          hidden={active !== index}
          className="card overflow-hidden"
        >
          <div className="border-b border-border p-5">
            <h3 className="text-lg">{example.title}</h3>
            <p className="mt-1 text-sm text-text-secondary">{example.description}</p>
          </div>
          <div className="grid gap-0 md:grid-cols-2">
            <div className="min-w-0 p-5">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="text-sm font-bold">Command</h4>
                <CopyButton text={example.command} variant="outline" label="Copy" className="!px-3 !py-1 !text-xs" />
              </div>
              <pre className="terminal whitespace-pre-wrap break-words">{example.command}</pre>
            </div>
            <div className="min-w-0 border-t border-border p-5 md:border-l md:border-t-0">
              <h4 className="mb-3 text-sm font-bold">Output</h4>
              <pre className="terminal whitespace-pre-wrap break-words text-[#9cafac]">{example.output}</pre>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
