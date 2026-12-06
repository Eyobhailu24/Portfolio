'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ArrowUpRight, Award, LayoutGrid, Network, Search, X } from 'lucide-react';
import { certificates, certificateImage, certificatePdfUrl, type Certificate } from '@/lib/certificates';
import { DeductionText } from '@/app/components/motion/DeductionText';

function BoardLoading() {
  return <div className="certificate-board-loading" role="status">Setting the scene…</div>;
}

const CertificateBoard = dynamic(() => import('./CertificateBoard'), { loading: BoardLoading });
const loadViewer = () => import('./CertificateViewer');
const CertificateViewer = dynamic(loadViewer);

export function CertificateCollection() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'board' | 'grid'>('board');
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<{ certificate: Certificate; source: HTMLElement } | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLElement | null>(null);
  const board = mode === 'board';
  const needle = query.trim().toLocaleLowerCase();
  const filtered = certificates.filter(item => (category === 'All' || item.category === category)
    && `${item.title} ${item.issuer} ${item.topic} ${item.kind} ${item.date}`.toLocaleLowerCase().includes(needle));

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      const frame = requestAnimationFrame(() => { setReady(true); void loadViewer().catch(() => {}); });
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setReady(true);
        void loadViewer().catch(() => {});
        observer.disconnect();
      }
    }, { rootMargin: '250px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function open(item: Certificate, element: HTMLElement) {
    launcher.current = element;
    setSelected({ certificate: item, source: element });
  }

  const close = useCallback(() => {
    setSelected(null);
    requestAnimationFrame(() => {
      const target = launcher.current?.isConnected ? launcher.current : container.current?.querySelector<HTMLElement>('[aria-label="Board view"]');
      target?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <div ref={container} className="certificate-collection mx-auto max-w-6xl">
      <div className="certificate-toolbar">
        <div className="certificate-filters" role="group" aria-label="Filter certificates">
          {['All', 'Skills', 'Work'].map(item => (
            <button key={item} type="button" aria-pressed={category === item} aria-controls="certificate-results"
              onClick={() => setCategory(item)}>{item}<span>{item === 'All' ? certificates.length : certificates.filter(c => c.category === item).length}</span></button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="certificate-search">
            <Search aria-hidden className="size-3.5 shrink-0" />
            <span className="sr-only">Search certificates</span>
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a certificate…" aria-controls="certificate-results" />
          </label>
          <div className="certificate-view-switch" role="group" aria-label="Certificate layout">
            <button type="button" aria-label="Board view" aria-pressed={board} onClick={() => { setReady(true); setMode('board'); }}><Network aria-hidden className="size-4" /><span>Board</span></button>
            <button type="button" aria-label="Grid view" aria-pressed={!board} onClick={() => setMode('grid')}><LayoutGrid aria-hidden className="size-4" /><span>Grid</span></button>
          </div>
        </div>
      </div>
      <div className="mb-4 flex items-center justify-between gap-3 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
        <p role="status" aria-live="polite">{String(filtered.length).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')} documents</p>
        {query && <button className="inline-flex min-h-9 items-center gap-1.5 rounded-sm hover:text-primary" type="button" onClick={() => setQuery('')}>Clear search <X aria-hidden className="size-3" /></button>}
      </div>
      <div id="certificate-results">
        {filtered.length === 0 ? (
          <div className="glass-panel py-20 text-center">
            <Search aria-hidden className="mx-auto mb-4 size-6 text-primary" />
            <h3 className="font-semibold">No documents found.</h3>
            <p className="mt-2 text-sm text-muted-foreground">Try a title, issuer, or a different category.</p>
            <button type="button" className="mt-5 rounded-full bg-control px-5 py-3 text-sm" onClick={() => { setQuery(''); setCategory('All'); }}>Show all certificates</button>
          </div>
        ) : board ? (ready ? <CertificateBoard certificates={filtered} onOpen={open} /> : <BoardLoading />) : (
          <div className="certificate-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, index) => (
              <article key={item.id} className="certificate-grid-card glass-panel group flex min-w-0 flex-col overflow-hidden">
                <button type="button" onClick={event => open(item, event.currentTarget)} className="certificate-grid-image relative block h-52 w-full" aria-label={`Inspect ${item.title}`}>
                  <Image src={certificateImage(item)} alt="" fill unoptimized sizes="(min-width: 1024px) 350px, (min-width: 640px) 45vw, 90vw" className="object-contain p-5 transition-transform duration-300 motion-safe:group-hover:-rotate-1" />
                  <span className="absolute top-3 left-3 rounded-full bg-background/95 px-2.5 py-1 font-mono text-[9px] text-primary">{String(index + 1).padStart(2, '0')} / {item.topic}</span>
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-muted-foreground">{item.issuer}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug"><button type="button" className="rounded-sm text-left hover:text-primary" onClick={event => open(item, event.currentTarget)}><DeductionText>{item.title}</DeductionText></button></h3>
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"><Award aria-hidden className="size-3.5 text-primary" />{item.kind}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs">
                    <span className="text-muted-foreground">{item.date}</span>
                    <a href={certificatePdfUrl(item)} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 text-primary">Original <ArrowUpRight aria-hidden className="size-3.5" /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      <noscript>
        <ul className="space-y-3">
          {certificates.map(item => <li key={item.id}><a className="text-primary underline" href={certificatePdfUrl(item)}>{item.title}</a></li>)}
        </ul>
      </noscript>
      <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">Original documents, a closer look, and a few connections along the way.</p>
      {selected && <CertificateViewer key={selected.certificate.id} certificate={selected.certificate} source={selected.source} onClose={close} />}
    </div>
  );
}
