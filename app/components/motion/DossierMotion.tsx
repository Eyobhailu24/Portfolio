'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/—';
const selector = '[data-deduction], [data-trace]';

/** One bounded animation loop for visible words. No persistent scroll/render loop. */
export function DossierMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pending = new Set<HTMLElement>();
    const active = new Map<HTMLElement, { start: number; text: string; cipher: HTMLElement | null }>();
    let frame = 0;
    let lastTick = 0;
    let observer: IntersectionObserver;

    const finish = (element: HTMLElement) => {
      element.dataset.deductionState = 'complete';
      const cipher = element.querySelector('.deduction-cipher');
      if (cipher) cipher.textContent = '';
      active.delete(element);
      pending.delete(element);
      observer?.unobserve(element);
    };

    const tick = (now: number) => {
      if (now - lastTick >= 42) {
        lastTick = now;
        active.forEach(({ start, text, cipher }, element) => {
          if (!element.isConnected || now - start >= 760) { finish(element); return; }
          if (now < start) return;
          if (element.dataset.deductionState !== 'revealing') element.dataset.deductionState = 'revealing';
          if (cipher && element.dataset.deduction === 'decode') {
            const progress = Math.min((now - start) / 600, 1);
            cipher.textContent = Array.from(text).map((letter, index, letters) =>
              /\s/.test(letter) || index / letters.length < progress ? letter : glyphs[Math.floor(Math.random() * glyphs.length)]
            ).join('');
          }
        });
      }
      frame = active.size ? requestAnimationFrame(tick) : 0;
    };

    const reveal = (element: HTMLElement) => {
      observer.unobserve(element);
      if (preference.matches || document.hidden || element.contains(document.activeElement)) { finish(element); return; }
      if (element.hasAttribute('data-trace')) { finish(element); return; }
      const cipher = element.querySelector<HTMLElement>('.deduction-cipher');
      const text = element.querySelector('.deduction-source')?.textContent ?? '';
      const start = performance.now() + Math.min(Number(element.dataset.deductionDelay) || 0, 140);
      if (cipher) cipher.textContent = text;
      element.dataset.deductionState = 'pending';
      active.set(element, { start, text, cipher });
      if (!frame) frame = requestAnimationFrame(tick);
    };

    observer = new IntersectionObserver(entries => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.dataset.deductionDelay = String(Math.min(index * 25, 125));
        reveal(element);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -24px 0px' });

    const register = (element: HTMLElement) => {
      if (element.dataset.deductionState === 'complete' || pending.has(element)) return;
      if (preference.matches) { finish(element); return; }
      pending.add(element);
      // Arming only after hydration preserves readable HTML with JS disabled.
      element.dataset.deductionState = 'armed';
      observer.observe(element);
    };
    const scan = (root: ParentNode) => root.querySelectorAll<HTMLElement>(selector).forEach(register);
    const ready = () => {
      if (document.documentElement.dataset.intro !== 'running') scan(document);
    };
    ready();
    const changes = new MutationObserver(records => {
      if (document.documentElement.dataset.intro === 'running') return;
      records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(selector)) register(node);
          scan(node);
        });
        record.removedNodes.forEach(node => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(selector)) finish(node);
          node.querySelectorAll<HTMLElement>(selector).forEach(finish);
        });
      });
    });
    changes.observe(document.body, { childList: true, subtree: true });
    const showAll = () => {
      if (preference.matches || document.hidden) {
        if (preference.matches) [...pending].forEach(finish);
        active.forEach((_, element) => finish(element));
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      const word = event.target.closest<HTMLElement>('[data-deduction]');
      if (word) finish(word);
      event.target.querySelectorAll<HTMLElement>(selector).forEach(finish);
    };
    window.addEventListener('portfolio:intro-complete', ready);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('visibilitychange', showAll);
    preference.addEventListener('change', showAll);
    return () => {
      observer.disconnect();
      changes.disconnect();
      cancelAnimationFrame(frame);
      // Reset unfinished nodes so React's development effect replay can re-arm them.
      pending.forEach(element => {
        delete element.dataset.deductionState;
        const cipher = element.querySelector('.deduction-cipher');
        if (cipher) cipher.textContent = '';
      });
      active.clear();
      pending.clear();
      window.removeEventListener('portfolio:intro-complete', ready);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('visibilitychange', showAll);
      preference.removeEventListener('change', showAll);
    };
  }, [pathname]);

  return null;
}
