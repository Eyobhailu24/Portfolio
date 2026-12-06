'use client';

import { RotateCcw } from 'lucide-react';

export function ReplayIntro() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event('portfolio:intro-replay'))}
      className="intro-replay inline-flex min-h-10 items-center gap-2 rounded-sm px-2 font-mono text-[10px] tracking-wide text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
      <RotateCcw aria-hidden className="size-3" />Replay intro
    </button>
  );
}
