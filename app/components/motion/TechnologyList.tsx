'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { DeductionText } from './DeductionText';

type Props = { label: string; items: { name: string; icon: ReactNode }[]; duration?: number };

export function TechnologyList({ label, items, duration = 65 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element || !('IntersectionObserver' in window)) return;
    let visible = false;
    const sync = () => { element.dataset.running = String(visible && !document.hidden); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync); };
  }, []);
  const startManualScroll = () => {
    const element = root.current;
    const view = viewport.current;
    const track = view?.querySelector<HTMLElement>('.tech-track');
    if (!element || !view || !track || element.dataset.manual === 'true') return;
    const width = track.firstElementChild?.getBoundingClientRect().width || 1;
    const offset = new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
    const position = (view.scrollLeft - offset) % width;
    element.dataset.manual = 'true';
    view.scrollLeft = position;
    setPaused(true);
  };
  const togglePause = () => {
    if (paused && root.current?.dataset.manual === 'true' && viewport.current) {
      const width = viewport.current.querySelector('.tech-group')?.getBoundingClientRect().width || 1;
      root.current.style.setProperty('--strip-offset', `-${(viewport.current.scrollLeft % width) / width * duration}s`);
      root.current.dataset.manual = 'false';
      viewport.current.scrollLeft = 0;
    }
    setPaused(value => !value);
  };
  const move = (direction: number) => {
    startManualScroll();
    const element = viewport.current;
    element?.scrollBy({ left: direction * element.clientWidth * 0.65, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return (
    <div ref={root} className="technology-strip" data-paused={paused} data-running="false" style={{ '--strip-duration': `${duration}s` } as CSSProperties}>
      <div ref={viewport} role="region" aria-label={label} tabIndex={0} onPointerDown={startManualScroll} onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
      }} className="tech-viewport rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
        <div className="tech-track">
          {[0, 1].map(copy => <ul key={copy} className="tech-group" aria-hidden={copy === 1 ? true : undefined}>
            {items.map(({ name, icon }) => <li key={name} className="tech-item"><span aria-hidden className="text-primary [&>svg]:size-5 [&>img]:size-5">{icon}</span><span className="text-sm font-medium">{copy === 0 ? <DeductionText>{name}</DeductionText> : name}</span></li>)}
          </ul>)}
        </div>
      </div>
      <div className="tech-controls mt-4 flex items-center justify-end gap-2">
        <button type="button" onClick={() => move(-1)} aria-label={`Scroll ${label.toLowerCase()} left`} className="tech-control"><ArrowLeft aria-hidden className="size-3.5" /></button>
        <button type="button" onClick={togglePause} aria-pressed={paused} aria-label={`${paused ? 'Resume' : 'Pause'} ${label.toLowerCase()} animation`} className="tech-control gap-2 px-3">{paused ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}<span className="text-[11px]">{paused ? 'Resume' : 'Pause'}</span></button>
        <button type="button" onClick={() => move(1)} aria-label={`Scroll ${label.toLowerCase()} right`} className="tech-control"><ArrowRight aria-hidden className="size-3.5" /></button>
      </div>
    </div>
  );
}
