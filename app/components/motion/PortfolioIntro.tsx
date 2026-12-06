'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/lib/content';
import { createIntroTimeline, introBootstrap, INTRO_TIMING } from '@/lib/intro-sequence.mjs';

const sequenceStyle = {
  '--intro-duration': `${INTRO_TIMING.end}ms`,
  '--intro-mark-duration': `${INTRO_TIMING.craft}ms`,
  '--intro-craft-delay': `${INTRO_TIMING.craft}ms`,
  '--intro-craft-duration': `${INTRO_TIMING.signature - INTRO_TIMING.craft}ms`,
  '--intro-signature-delay': `${INTRO_TIMING.signature}ms`,
  '--intro-signature-duration': `${INTRO_TIMING.end - INTRO_TIMING.signature}ms`,
} as CSSProperties;

export function PortfolioIntro() {
  const screen = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const name = useRef<HTMLSpanElement>(null);
  const cipher = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const content = document.getElementById('portfolio-content');
    const overlay = screen.current;
    const button = skip.current;
    if (!content || !overlay || !button) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let sequence: ReturnType<typeof createIntroTimeline> | undefined;
    let active = false;
    let frame = 0;
    let previousOverflow = '';
    let previousInert = false;
    let returnFocus: HTMLElement | null = null;
    let startedAt = 0;

    const stopDecode = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (name.current) delete name.current.dataset.decoding;
      if (cipher.current) cipher.current.textContent = '';
    };
    const decodeName = (elapsed: number) => {
      stopDecode();
      if (elapsed >= INTRO_TIMING.signature + 680 || !name.current || !cipher.current) return;
      name.current.dataset.decoding = 'true';
      let lastTick = 0;
      const tick = (now: number) => {
        if (!active || preference.matches) { stopDecode(); return; }
        const progress = Math.min((Date.now() - startedAt - INTRO_TIMING.signature) / 680, 1);
        if (progress >= 1) { stopDecode(); return; }
        if (now - lastTick >= 42 && cipher.current) {
          lastTick = now;
          const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
          cipher.current.textContent = Array.from(profile.name.toUpperCase()).map((letter, index, letters) =>
            letter === ' ' || index / letters.length < progress ? letter : glyphs[Math.floor(Math.random() * glyphs.length)]
          ).join('');
        }
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const releasePage = () => {
      if (!active) return;
      active = false;
      content.inert = previousInert;
      html.style.overflow = previousOverflow;
      stopDecode();
    };
    const complete = () => {
      const hadFocus = overlay.contains(document.activeElement);
      const alreadyComplete = html.dataset.intro === 'done';
      releasePage();
      html.dataset.intro = 'done';
      html.dataset.introPhase = 'complete';
      if (!alreadyComplete) window.dispatchEvent(new Event('portfolio:intro-complete'));
      if (hadFocus) (returnFocus?.isConnected ? returnFocus : document.getElementById('hero-heading'))?.focus({ preventScroll: true });
    };
    const begin = (replay = false) => {
      if (active || preference.matches) {
        if (!active && html.dataset.intro === 'running') complete();
        return;
      }
      returnFocus = replay && document.activeElement instanceof HTMLElement ? document.activeElement : null;
      startedAt = replay ? Date.now() : Number(html.dataset.introStarted) || Date.now();
      if (replay) {
        // Restart the CSS timeline without remounting the page or its revealed content.
        html.dataset.intro = 'restart';
        void overlay.offsetWidth;
        html.dataset.introStarted = String(startedAt);
        html.dataset.intro = 'running';
      }
      previousOverflow = html.style.overflow;
      previousInert = content.inert;
      active = true;
      content.inert = true;
      html.style.overflow = 'hidden';
      button.focus({ preventScroll: true });
      sequence = createIntroTimeline({
        startedAt,
        onPhase: (phase: string, elapsed: number) => {
          html.dataset.introPhase = phase;
          if (phase === 'signature') decodeName(elapsed);
        },
        onComplete: complete,
      });
    };
    const dismiss = () => sequence?.dismiss();
    const onKey = (event: KeyboardEvent) => {
      if (!active) return;
      if (event.key === 'Escape') { event.preventDefault(); dismiss(); }
      if (event.key === 'Tab') { event.preventDefault(); button.focus({ preventScroll: true }); }
    };
    const onPreference = () => { if (preference.matches) dismiss(); };
    const onVisibility = () => { if (document.hidden) dismiss(); };
    const onReplay = () => begin(true);
    const onDeadline = () => { if (active && html.dataset.intro === 'done') dismiss(); };

    button.addEventListener('click', dismiss);
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisibility);
    preference.addEventListener('change', onPreference);
    window.addEventListener('portfolio:intro-replay', onReplay);
    window.addEventListener('portfolio:intro-complete', onDeadline);
    if (html.dataset.intro === 'running') begin();
    return () => {
      sequence?.cancel();
      releasePage();
      button.removeEventListener('click', dismiss);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      preference.removeEventListener('change', onPreference);
      window.removeEventListener('portfolio:intro-replay', onReplay);
      window.removeEventListener('portfolio:intro-complete', onDeadline);
      // Effect replay resumes the same clock; leaving the route releases other pages.
      queueMicrotask(() => {
        if (!overlay.isConnected && html.dataset.intro === 'running' && Number(html.dataset.introStarted) === startedAt) {
          html.dataset.intro = 'done';
          html.dataset.introPhase = 'complete';
          window.dispatchEvent(new Event('portfolio:intro-complete'));
        }
      });
    };
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introBootstrap }} />
      <noscript><style>{`.portfolio-splash,.intro-replay{display:none!important}`}</style></noscript>
      <div ref={screen} className="portfolio-splash" style={sequenceStyle} role="dialog" aria-modal="true" aria-labelledby="intro-name" aria-describedby="intro-role">
        <h2 id="intro-name" className="sr-only">{profile.name} — Personal archive</h2>
        <p id="intro-role" className="sr-only">{profile.role}. A three-part introduction. Skip at any time.</p>
        <div className="intro-atmosphere" aria-hidden="true">
          <div className="archive-grain" /><div className="intro-vignette" /><div className="intro-light" />
          <svg className="intro-registration" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
            <path d="M64 128V64h64m1184 0h64v64M64 772v64h64m1184 0h64v-64M0 450h96m1248 0h96M720 0v64m0 772v64" />
            <path d="M200 450h1040M720 150v600" strokeDasharray="2 10" opacity=".35" />
            <circle cx="720" cy="450" r="275" opacity=".3" /><circle cx="720" cy="450" r="280" strokeDasharray="1 12" opacity=".5" />
          </svg>
        </div>
        <div className="intro-topline" aria-hidden="true"><span>EH / PERSONAL ARCHIVE</span><span>EST. IN CURIOSITY</span></div>

        <div className="intro-stage" aria-hidden="true">
          <div className="intro-phase intro-phase-mark">
            <svg className="intro-emblem" viewBox="0 0 360 360" fill="none">
              <g className="intro-mark-guides"><path d="M180 44 316 180 180 316 44 180Z" /><circle cx="180" cy="180" r="112" /><path d="M28 180h34m236 0h34M180 28v34m0 236v34" /></g>
              <path className="intro-mark-trace" pathLength="1" d="M91 105h178v150H91ZM72 126v-40h40m136 0h40v40M72 234v40h40m136 0h40v-40" />
              <path className="intro-mark-glyph" pathLength="1" d="M111 127h53v15h-37v29h32v15h-32v29h37v15h-53ZM190 127h16v44h34v-44h16v103h-16v-44h-34v44h-16Z" />
              <path className="intro-mark-baseline" pathLength="1" d="M111 246h145" />
            </svg>
            <p className="intro-small-label intro-mark-label">THE PERSONAL MARK</p>
          </div>

          <div className="intro-phase intro-phase-craft">
            <svg className="intro-craft-diagram" viewBox="0 0 600 180" fill="none">
              <path className="intro-craft-thread" pathLength="1" d="M100 100 300 65l200 35M100 100l200 55 200-55" />
              <g className="intro-craft-node intro-craft-node-one"><path d="m100 72 28 28-28 28-28-28Z" /><path d="M89 100h22m-11-11v22" /></g>
              <g className="intro-craft-node intro-craft-node-two"><circle cx="300" cy="65" r="28" /><path d="m289 58-8 7 8 7m22-14 8 7-8 7m-7-20-8 26" /></g>
              <g className="intro-craft-node intro-craft-node-three"><path d="M480 80h40v40h-40Z" /><circle cx="500" cy="100" r="7" /><path d="M500 72v8m28 20h-8m-20 28v-8m-28-20h8" /></g>
            </svg>
            <div className="intro-craft-words"><span>Design.</span><span>Engineer.</span><span>Connect.</span></div>
            <p className="intro-small-label intro-craft-label">A PRACTICE IN THREE PARTS</p>
          </div>

          <div className="intro-bridge-rule" />

          <div className="intro-phase intro-phase-signature">
            <p className="intro-small-label intro-signature-reference">PERSONAL DOSSIER / EH—001</p>
            <div className="intro-signature-frame">
              <span ref={name} className="intro-wordmark"><span className="intro-wordmark-source">{profile.name}</span><span ref={cipher} className="intro-wordmark-cipher" /></span>
            </div>
            <p className="intro-signature-role">{profile.role}</p>
            <svg className="intro-signature-rule" viewBox="0 0 360 12" fill="none"><path pathLength="1" d="M0 6h164m32 0h164" /><path d="m180 2 4 4-4 4-4-4Z" /></svg>
            <p className="intro-small-label intro-signature-caption">A FEW THINGS WORTH UNCOVERING.</p>
          </div>
        </div>

        <div className="intro-bottomline">
          <div className="intro-chapters" aria-hidden="true"><span className="intro-chapter-mark">01</span><i /><span className="intro-chapter-craft">02</span><i /><span className="intro-chapter-signature">03</span></div>
          <button ref={skip} type="button" className="intro-skip">Skip intro <ArrowUpRight aria-hidden className="size-3.5" /></button>
        </div>
      </div>
    </>
  );
}
