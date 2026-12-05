'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Project } from '@/lib/projects';

function CopyValue({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copy() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
    timer.current = setTimeout(() => setStatus('idle'), 2200);
  }

  return (
    <div>
      <Button type="button" variant="outline" size="sm" className="rounded-full" aria-label={`Copy ${label}`} onClick={copy}>
        {status === 'copied' ? <Check aria-hidden className="size-3" /> : <Copy aria-hidden className="size-3" />}
        {status === 'copied' ? 'Copied' : 'Copy'}
      </Button>
      <span aria-live="polite" className="sr-only">{status === 'copied' ? `${label} copied.` : ''}</span>
      {status === 'error' && <p role="status" className="mt-2 max-w-40 text-xs text-muted-foreground">Select the value and copy it manually.</p>}
    </div>
  );
}

export function ProjectDemoAccess({ access }: { access: NonNullable<Project['demoAccess']> }) {
  return (
    <section id="demo-access" aria-labelledby="demo-access-heading" className="mt-14 scroll-mt-8 border-t border-border/50 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-primary uppercase">Explore the live demo</p>
          <h2 id="demo-access-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Try the dashboards.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">Use a preverified account to explore each role. No signup or OTP is needed for these demo sign-ins.</p>
        </div>
        <Button asChild className="rounded-full"><a href={access.loginUrl} target="_blank" rel="noopener noreferrer">Open sign-in <LogIn aria-hidden className="size-4" /></a></Button>
      </div>
      <div className="glass-panel mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4">
        <div><p className="text-xs text-muted-foreground">Password for all four accounts</p><code className="mt-1 block select-all font-mono text-base tracking-wider text-primary">{access.password}</code></div>
        <CopyValue value={access.password} label="demo password" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {access.accounts.map(account => (
          <article key={account.role} className="glass-panel flex min-w-0 flex-col rounded-2xl p-5 sm:p-6">
            <h3 className="text-lg font-semibold">{account.role}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{account.description}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <code className="select-all font-mono text-sm text-primary">{account.phone}</code>
              <CopyValue value={account.phone} label={`${account.role.toLowerCase()} phone`} />
            </div>
            <a href={new URL(account.dashboardPath, access.loginUrl).href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-sm text-xs text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Open {account.role.toLowerCase()} dashboard <ArrowUpRight aria-hidden className="size-3.5" /></a>
          </article>
        ))}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Copy a phone number and the shared password, then sign in. Sign out before switching roles. These are shared demonstration accounts with synthetic data; use sample information and do not enter real payment details.</p>
    </section>
  );
}
