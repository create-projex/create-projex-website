'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  /** Visible label. Omit for an icon-only button. */
  label?: string;
  /** Accessible name, used when there is no visible label. */
  ariaLabel?: string;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
}

export default function CopyButton({
  text,
  label,
  ariaLabel = 'Copy to clipboard',
  variant = 'primary',
  className = '',
}: CopyButtonProps) {
  const [status, setStatus] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      setStatus('Copy failed');
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 2000);
  }

  const styles =
    variant === 'outline'
      ? 'btn-outline'
      : variant === 'ghost'
        ? 'grid h-8 w-8 place-items-center rounded-lg text-[#9cafac] transition hover:bg-white/10 hover:text-white'
        : 'btn-primary';

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label ? undefined : ariaLabel}
        className={`${styles} ${className}`}
      >
        {status === 'Copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {label && (status === 'Copied' ? 'Copied' : label)}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {status}
      </span>
    </>
  );
}
