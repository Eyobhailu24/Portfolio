'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/lib/content';

// Runs in the initial HTML before the overlay paints; no network or resource waits.
const bootstrap = `(()=>{try{const d=document.documentElement;const skip=location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('eh-intro-seen');d.dataset.intro=skip?'skip':'running';d.dataset.introStarted=String(Date.now());sessionStorage.setItem('eh-intro-seen','1')}catch{document.documentElement.dataset.intro='skip'}})()`;

export function PortfolioIntro() {
  const screen = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const content = document.getElementById('portfolio-content');
    if (html.dataset.intro !== 'running' || !content) return;
    const remaining = Math.max(0, 1350 - (Date.now() - Number(html.dataset.introStarted)));
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dismiss = () => {
      const hadFocus = screen.current?.contains(document.activeElement);
      html.dataset.intro = 'done';
      window.dispatchEvent(new Event('portfolio:intro-complete'));
      content.inert = false;
      if (hadFocus) document.getElementById('hero-heading')?.focus({ preventScroll: true });
    };
    if (!remaining || preference.matches) { dismiss(); return; }
    content.inert = true;
    skip.current?.focus({ preventScroll: true });
    const timer = window.setTimeout(dismiss, remaining);
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') dismiss(); };
    const onPreference = () => { if (preference.matches) dismiss(); };
    document.addEventListener('keydown', onKey);
    preference.addEventListener('change', onPreference);
    skip.current?.addEventListener('click', dismiss);
    const button = skip.current;
    return () => {
      window.clearTimeout(timer);
      content.inert = false;
      button?.removeEventListener('click', dismiss);
      document.removeEventListener('keydown', onKey);
      preference.removeEventListener('change', onPreference);
    };
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      <noscript><style>{`.portfolio-splash{display:none!important}`}</style></noscript>
      <div ref={screen} className="portfolio-splash" role="dialog" aria-modal="true" aria-labelledby="intro-name" aria-describedby="intro-role">
        <div aria-hidden className="splash-grid" />
        <div className="absolute inset-x-6 top-7 flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] text-muted-foreground sm:inset-x-12 sm:top-10"><span>EH<span className="text-primary"> / </span>PERSONAL ARCHIVE</span><span className="hidden sm:block">OPENING THE DOSSIER</span></div>
        <div className="relative flex flex-col items-center px-6 text-center">
          <div aria-hidden className="splash-emblem relative flex items-center justify-center">
            <svg viewBox="0 0 320 320" className="absolute inset-0 size-full text-primary" fill="none">
              <path className="splash-line" pathLength="1" d="M49 66h83l20 22h119v176H49Z" stroke="currentColor" strokeWidth="1" opacity="0.6" />
              <path className="splash-line splash-line-offset" pathLength="1" d="M64 96h192v154H64Z" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
              <circle className="splash-line" pathLength="1" cx="160" cy="170" r="65" stroke="currentColor" opacity="0.7" />
              <path className="splash-line" pathLength="1" d="M98 238h124M98 108h40" stroke="currentColor" opacity="0.5" />
            </svg>
            <span className="splash-monogram font-semibold tracking-[-0.09em]">EH<span className="text-primary">.</span></span>
          </div>
          <h2 id="intro-name" className="splash-name mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{profile.name}</h2>
          <p id="intro-role" className="splash-role mt-3 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase sm:text-xs">{profile.role}</p>
          <p className="splash-file-label mt-6">A few things worth uncovering.</p>
          <div aria-hidden className="mt-8 h-px w-36 overflow-hidden bg-primary/15"><div className="splash-progress h-full origin-left bg-primary" /></div>
        </div>
        <p aria-hidden className="absolute bottom-10 left-6 hidden font-mono text-[10px] tracking-[0.16em] text-muted-foreground sm:left-12 sm:block">DESIGN <span className="px-2 text-primary">/</span> BUILD <span className="px-2 text-primary">/</span> EXPLORE</p>
        <button ref={skip} type="button" className="absolute right-6 bottom-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-control/40 px-4 py-3 text-xs text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:right-12">Skip intro <ArrowUpRight aria-hidden className="size-3.5" /></button>
      </div>
    </>
  );
}
