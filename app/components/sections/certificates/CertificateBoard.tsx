'use client';

import { useEffect, useRef, useState, type PointerEvent, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { Focus, Grip, Lightbulb, Minus, Move, Plus, RotateCcw } from 'lucide-react';
import { certificateImage, type Certificate } from '@/lib/certificates';
import { BOARD_WIDTH, BOARD_HEIGHT, cardLayouts, connections, constrainCard, constrainView, fitBoard, pinPosition, zoomBoard } from '@/lib/certificate-board.mjs';

type Position = { x: number; y: number };
type View = Position & { scale: number };
type Drag = {
  pointer: number; id: string | null; start: Position; origin: Position;
  view: View; moved: boolean;
};
const initialPositions = (): Record<string, Position> => Object.fromEntries(Object.entries(cardLayouts).map(([id, card]) => [id, { x: card.x, y: card.y }]));
const paperTransform = (id: string, position: Position) => `translate(${position.x}px, ${position.y}px) rotate(${cardLayouts[id].angle}deg)`;
const viewTransform = (view: View) => `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;

export default function CertificateBoard({ certificates, onOpen }: {
  certificates: Certificate[];
  onOpen: (certificate: Certificate, element: HTMLElement) => void;
}) {
  const [positions, setPositions] = useState(initialPositions);
  const [view, setView] = useState(() => fitBoard(1000, 640));
  const [minimumScale, setMinimumScale] = useState(() => fitBoard(1000, 640).scale);
  const [lit, setLit] = useState(true);
  const [activeFamily, setActiveFamily] = useState<string | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef(new Map<string, HTMLDivElement>());
  const lines = useRef(new Map<string, SVGLineElement>());
  const positionRef = useRef(initialPositions());
  const viewRef = useRef(view);
  const dimensions = useRef({ width: 1000, height: 640 });
  const drag = useRef<Drag | null>(null);
  const point = useRef<Position | null>(null);
  const frame = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const ids = new Set(certificates.map(item => item.id));
  const visibleConnections = connections.filter(([from, to]) => ids.has(from) && ids.has(to));

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const measure = () => {
      const { width, height } = element.getBoundingClientRect();
      dimensions.current = { width, height };
      const next = fitBoard(width, height);
      viewRef.current = next;
      setMinimumScale(next.scale);
      setView(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => {
      observer.disconnect();
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  function paintCard(id: string, position: Position) {
    const card = cards.current.get(id);
    if (card) card.style.transform = paperTransform(id, position);
    connections.forEach(([from, to]) => {
      if (from !== id && to !== id) return;
      const line = lines.current.get(`${from}-${to}`);
      if (!line) return;
      const a = pinPosition(from, positionRef.current[from]);
      const b = pinPosition(to, positionRef.current[to]);
      line.setAttribute('x1', String(a.x)); line.setAttribute('y1', String(a.y));
      line.setAttribute('x2', String(b.x)); line.setAttribute('y2', String(b.y));
    });
  }

  // Pointer movement touches only transforms and the affected SVG lines, once per frame.
  // React state is committed on release; nothing runs while the board is idle.
  function paintDrag() {
    frame.current = null;
    const current = drag.current;
    const latest = point.current;
    if (!current || !latest) return;
    const dx = latest.x - current.start.x;
    const dy = latest.y - current.start.y;
    if (!current.moved && Math.hypot(dx, dy) < 5) return;
    current.moved = true;
    if (viewport.current) viewport.current.dataset.dragging = 'true';
    if (current.id) {
      const next = constrainCard(current.id, current.origin.x + dx / current.view.scale, current.origin.y + dy / current.view.scale);
      positionRef.current[current.id] = next;
      paintCard(current.id, next);
    } else {
      const next = constrainView({ ...current.view, x: current.view.x + dx, y: current.view.y + dy }, dimensions.current.width, dimensions.current.height);
      viewRef.current = next;
      if (stage.current) stage.current.style.transform = viewTransform(next);
    }
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary || drag.current) return;
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-certificate-id]');
    const id = target?.dataset.certificateId ?? null;
    suppressClick.current = false;
    drag.current = {
      pointer: event.pointerId, id,
      start: { x: event.clientX, y: event.clientY },
      origin: id ? { ...positionRef.current[id] } : { x: viewRef.current.x, y: viewRef.current.y },
      view: { ...viewRef.current }, moved: false,
    };
    // Capture on the original button so a quick selection still clicks that button,
    // and even a drag starting at the viewport edge keeps receiving movement.
    (target ?? event.currentTarget).setPointerCapture(event.pointerId);
    target?.focus({ preventScroll: true });
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current || drag.current.pointer !== event.pointerId) return;
    point.current = { x: event.clientX, y: event.clientY };
    if (frame.current === null) frame.current = requestAnimationFrame(paintDrag);
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const current = drag.current;
    if (!current || current.pointer !== event.pointerId) return;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    if (!cancelled) {
      point.current = { x: event.clientX, y: event.clientY };
      paintDrag();
    }
    frame.current = null;
    suppressClick.current = current.moved;
    if (current.moved) {
      setPositions({ ...positionRef.current });
      setView({ ...viewRef.current });
    }
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = 'false';
    point.current = null;
  }

  function zoom(factor: number) {
    const next = zoomBoard(viewRef.current, factor, dimensions.current.width, dimensions.current.height);
    viewRef.current = next;
    setView(next);
  }

  function fit() {
    const next = fitBoard(dimensions.current.width, dimensions.current.height);
    viewRef.current = next;
    setView(next);
  }

  function reset() {
    const next = initialPositions();
    positionRef.current = next;
    setPositions(next);
    fit();
  }

  function moveWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, id: string) {
    const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!direction) return;
    event.preventDefault();
    const step = event.shiftKey ? 30 : 10;
    const current = positionRef.current[id];
    const next = constrainCard(id, current.x + direction[0] * step, current.y + direction[1] * step);
    positionRef.current[id] = next;
    setPositions({ ...positionRef.current });
  }

  function revealFocusedCard(id: string) {
    if (drag.current) return;
    const current = viewRef.current;
    const position = positionRef.current[id];
    const layout = cardLayouts[id];
    const { width, height } = dimensions.current;
    const left = current.x + position.x * current.scale;
    const top = current.y + position.y * current.scale;
    if (left >= 16 && top >= 16 && left + layout.width * current.scale <= width - 16 && top + layout.height * current.scale <= height - 16) return;
    const next = constrainView({ ...current,
      x: width / 2 - (position.x + layout.width / 2) * current.scale,
      y: height / 2 - (position.y + layout.height / 2) * current.scale,
    }, width, height);
    viewRef.current = next;
    setView(next);
  }

  return (
    <div className="certificate-scene" data-lit={lit}>
      <div className="certificate-scene-heading"><span className="certificate-status-dot" />THE CREDENTIAL FILES<span className="ml-auto opacity-60">EST. 2024</span></div>
      <div className="certificate-lamp" aria-hidden="true"><div className="certificate-lamp-wire" /><div className="certificate-lamp-shade" /><div className="certificate-lamp-bulb" /></div>
      <div className="certificate-light-beam" aria-hidden="true" data-reveal="none" />
      <div ref={viewport} className="certificate-board-viewport" role="group" aria-label="Interactive certificate board" aria-describedby="certificate-board-help"
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={event => finishDrag(event)} onPointerCancel={event => finishDrag(event, true)}
        onLostPointerCapture={event => { if (drag.current) finishDrag(event, true); }}>
        <div ref={stage} className="certificate-board-stage" style={{ width: BOARD_WIDTH, height: BOARD_HEIGHT, transform: viewTransform(view) }}>
          <span className="certificate-board-screw screw-tl" aria-hidden="true" /><span className="certificate-board-screw screw-tr" aria-hidden="true" /><span className="certificate-board-screw screw-bl" aria-hidden="true" /><span className="certificate-board-screw screw-br" aria-hidden="true" />
          <svg className="certificate-threads" width={BOARD_WIDTH} height={BOARD_HEIGHT} aria-hidden="true">
            {visibleConnections.map(([from, to]) => {
              const a = pinPosition(from, positions[from]); const b = pinPosition(to, positions[to]);
              return <line key={`${from}-${to}`} ref={element => { if (element) lines.current.set(`${from}-${to}`, element); else lines.current.delete(`${from}-${to}`); }}
                x1={a.x} y1={a.y} x2={b.x} y2={b.y} data-highlighted={activeFamily === 'eshe'} />;
            })}
          </svg>
          <div className="certificate-note note-one" aria-hidden="true">Stay<br /><strong>curious.</strong><span>always a student</span></div>
          <div className="certificate-note note-two" aria-hidden="true">LEARN.<br />BUILD.<br /><strong>REPEAT.</strong></div>
          <div className="certificate-note note-three" aria-hidden="true">Connected by<br /><strong>curiosity ↗</strong></div>
          {certificates.map((item, index) => {
            const layout = cardLayouts[item.id];
            return (
              <div key={item.id} className="certificate-paper-position" ref={element => { if (element) cards.current.set(item.id, element); else cards.current.delete(item.id); }}
                style={{ width: layout.width, height: layout.height, transform: paperTransform(item.id, positions[item.id]) }}>
                <button type="button" className="certificate-paper" data-certificate-id={item.id} data-certificate-angle={layout.angle} data-family={item.family} data-related={activeFamily === item.family}
                  data-reveal="up" data-reveal-delay={Math.min(index * 22, 140)}
                  onPointerEnter={event => { if (event.pointerType === 'mouse' && !drag.current) setActiveFamily(item.family); }} onPointerLeave={() => { if (!drag.current) setActiveFamily(null); }}
                  onFocus={() => { setActiveFamily(item.family); revealFocusedCard(item.id); }} onBlur={() => setActiveFamily(null)}
                  onKeyDown={event => moveWithKeyboard(event, item.id)}
                  onClick={event => { if (event.detail > 0 && suppressClick.current) { suppressClick.current = false; return; } onOpen(item, event.currentTarget); }}
                  aria-label={`Inspect ${item.title}`} aria-describedby="certificate-board-help">
                  <span className="certificate-pin" aria-hidden="true" />
                  <span className="certificate-paper-topline"><span>{String(index + 1).padStart(2, '0')} / {item.topic}</span><ArrowMark /></span>
                  <span className={`certificate-paper-image ${item.category === 'Work' ? 'certificate-paper-portrait' : ''}`}>
                    <Image src={certificateImage(item)} alt="" fill unoptimized sizes="220px" className="object-contain" draggable={false} />
                  </span>
                  <span className="certificate-paper-title">{item.title}</span>
                  <span className="certificate-paper-issuer">{item.family === 'eshe' ? 'e-SHE · Ministry of Education' : item.issuer}</span>
                  <span className="certificate-paper-date">{item.date}</span>
                </button>
              </div>
            );
          })}
          <div className="certificate-board-plaque" aria-hidden="true">EYOB HAILU / ALWAYS IN PROGRESS</div>
        </div>
      </div>
      <div className="certificate-board-footer">
        <p id="certificate-board-help" className="certificate-board-help"><Grip aria-hidden className="size-4 shrink-0" /><span>Drag to rearrange. Select to inspect.<span className="sr-only"> Use arrow keys to move a focused document, Shift for larger steps, and Enter to open it. Drag empty space to pan. Use the zoom, fit, and reset buttons to navigate.</span></span></p>
        <div className="certificate-board-controls" role="group" aria-label="Board controls">
          <button type="button" className="certificate-icon-button" aria-label="Zoom out" title="Zoom out" onClick={() => zoom(1 / 1.25)} disabled={view.scale <= minimumScale + 0.001}><Minus aria-hidden className="size-4" /></button>
          <output className="certificate-zoom" aria-label="Board zoom">{Math.round(view.scale * 100)}%</output>
          <button type="button" className="certificate-icon-button" aria-label="Zoom in" title="Zoom in" onClick={() => zoom(1.25)} disabled={view.scale >= 2.2}><Plus aria-hidden className="size-4" /></button>
          <span className="certificate-control-divider" />
          <button type="button" className="certificate-icon-button" aria-label="Fit board" title="Fit board" onClick={fit}><Focus aria-hidden className="size-4" /></button>
          <button type="button" className="certificate-icon-button" aria-label="Reset layout" title="Reset layout" onClick={reset}><RotateCcw aria-hidden className="size-4" /></button>
          <button type="button" className="certificate-icon-button" aria-label="Board lamp" aria-pressed={lit} title={lit ? 'Turn lamp off' : 'Turn lamp on'} onClick={() => setLit(value => !value)}><Lightbulb aria-hidden className="size-4" /></button>
        </div>
      </div>
      <p className="certificate-board-mobile-hint"><Move aria-hidden className="size-3.5" />Use + to look closer. Drag empty space to move around.</p>
    </div>
  );
}

function ArrowMark() {
  return <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.4" /></svg>;
}
