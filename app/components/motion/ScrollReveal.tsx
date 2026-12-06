'use client';

import { useEffect } from 'react';

/** One observer, no scroll listeners, and no work between section entrances. */
export function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const revealed = new WeakSet<Element>();
    const watching = new WeakSet<Element>();
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;

    const configure = () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      if (preference.matches) return;

      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          observer?.unobserve(element);
          revealed.add(element);
          if (element.contains(document.activeElement) || document.hidden) return;
          const start = element.dataset.reveal === 'left' ? 'translate(-12px, 10px) rotate(-0.45deg)'
            : element.dataset.reveal === 'right' ? 'translate(12px, 10px) rotate(0.45deg)'
            : element.dataset.reveal === 'none' ? 'none' : 'translateY(16px)';

          const animation = element.animate(
            element.dataset.reveal === 'none'
              ? [{ opacity: 0 }, { opacity: 1 }]
              : [{ opacity: 0, transform: start }, { opacity: 1, transform: 'none' }],
            {
              duration: 620,
              delay: Number(element.dataset.revealDelay) || 0,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'backwards',
            },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
          animation.oncancel = () => animations.delete(animation);
        });
      }, { rootMargin: '0px 0px 50px 0px', threshold: 0 });

      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
        // Above-the-fold content and restored scroll positions never flash or wait.
        if (revealed.has(element)) return;
        if (element.getBoundingClientRect().top < window.innerHeight + 50) {
          revealed.add(element);
        } else {
          observer?.observe(element);
          watching.add(element);
        }
      });
    };

    configure();
    // Filtering and "show more" add cards after hydration; register only new nodes.
    const additions = new MutationObserver(records => {
      if (preference.matches) return;
      const register = (element: Element) => {
        if (revealed.has(element) || watching.has(element)) return;
        watching.add(element);
        observer?.observe(element);
      };
      records.forEach(record => {
        record.removedNodes.forEach(node => {
          if (!(node instanceof Element)) return;
          const remove = (element: Element) => { observer?.unobserve(element); watching.delete(element); };
          if (node.matches('[data-reveal]')) remove(node);
          node.querySelectorAll('[data-reveal]').forEach(remove);
        });
        record.addedNodes.forEach(node => {
          if (!(node instanceof Element)) return;
          if (node.matches('[data-reveal]')) register(node);
          node.querySelectorAll('[data-reveal]').forEach(register);
        });
      });
    });
    additions.observe(document.querySelector('main') ?? document.body, { childList: true, subtree: true });
    const finishForFocus = (event: FocusEvent) => animations.forEach(animation => {
      const target = (animation.effect as KeyframeEffect | null)?.target;
      if (target instanceof Element && event.target instanceof Node && target.contains(event.target)) animation.finish();
    });
    const finishWhenHidden = () => { if (document.hidden) animations.forEach(animation => animation.finish()); };
    document.addEventListener('focusin', finishForFocus);
    document.addEventListener('visibilitychange', finishWhenHidden);
    preference.addEventListener('change', configure);
    return () => {
      observer?.disconnect();
      additions.disconnect();
      animations.forEach(animation => animation.cancel());
      preference.removeEventListener('change', configure);
      document.removeEventListener('focusin', finishForFocus);
      document.removeEventListener('visibilitychange', finishWhenHidden);
    };
  }, []);

  return null;
}
