'use client';

import { useState } from 'react';

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function CopyButton({ text, label = 'Copy to clipboard', className, children }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" className={className} onClick={copy} aria-label={label}>
      {copied ? 'Copied!' : children}
    </button>
  );
}
