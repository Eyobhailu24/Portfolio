const OPEN_DURATION = 450;
const CLOSE_DURATION = 350;
const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

/** Recover the fitted image inside a rotated/scaled element's bounding rectangle. */
export function fittedCertificateBox({ rect, width, height, aspect, angle = 0, padding = {} }) {
  if (![rect.left, rect.top, rect.width, rect.height, width, height, aspect, angle].every(Number.isFinite)
    || Math.min(rect.width, rect.height, width, height, aspect) <= 0) return null;
  const radians = angle * Math.PI / 180;
  const cosine = Math.cos(radians), sine = Math.sin(radians);
  const scale = rect.width / (width * Math.abs(cosine) + height * Math.abs(sine));
  const { left = 0, right = 0, top = 0, bottom = 0 } = padding;
  const contentWidth = Math.max(0, width - left - right) * scale;
  const contentHeight = Math.max(0, height - top - bottom) * scale;
  const fittedWidth = Math.min(contentWidth, contentHeight * aspect);
  if (fittedWidth <= 0) return null;
  const offsetX = (left - right) / 2 * scale;
  const offsetY = (top - bottom) / 2 * scale;
  return {
    x: rect.left + rect.width / 2 + offsetX * cosine - offsetY * sine,
    y: rect.top + rect.height / 2 + offsetX * sine + offsetY * cosine,
    width: fittedWidth, height: fittedWidth / aspect, angle,
  };
}

export function certificateFlightTransform(box, base) {
  return `translate(${box.x - base.x}px, ${box.y - base.y}px) rotate(${box.angle - base.angle}deg) scale(${box.width / base.width}, ${box.height / base.height})`;
}

function measureImage(image, angle = 0, fallbackAspect = 0) {
  if (!image?.isConnected) return null;
  const style = getComputedStyle(image);
  return fittedCertificateBox({
    rect: image.getBoundingClientRect(), width: image.offsetWidth, height: image.offsetHeight,
    aspect: image.naturalWidth && image.naturalHeight ? image.naturalWidth / image.naturalHeight : fallbackAspect,
    angle,
    padding: {
      left: parseFloat(style.paddingLeft) || 0, right: parseFloat(style.paddingRight) || 0,
      top: parseFloat(style.paddingTop) || 0, bottom: parseFloat(style.paddingBottom) || 0,
    },
  });
}

function findOrigin(launcher) {
  const paper = launcher?.closest('.certificate-paper');
  const card = launcher?.closest('.certificate-grid-card');
  const owner = paper ?? card?.querySelector('.certificate-grid-image') ?? launcher;
  const image = owner?.querySelector('img');
  let angle = Number(paper?.dataset.certificateAngle) || 0;
  if (image && typeof DOMMatrixReadOnly !== 'undefined') {
    const transform = getComputedStyle(image).transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrixReadOnly(transform);
      angle += Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
    }
  }
  return { owner, image, angle };
}

function visibleBox(box, clip) {
  if (!box) return false;
  const left = box.x - box.width / 2, top = box.y - box.height / 2;
  return left < clip.right && left + box.width > clip.left && top < clip.bottom && top + box.height > clip.top;
}

/** Finite Web Animations only: no frame loop, resize polling, or React frame updates. */
export function createCertificateTransition({ modal, overlay, preview, flight, launcher, onReady, onExit }) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const origin = findOrigin(launcher);
  const originalVisibility = origin.owner?.style.visibility ?? '';
  const animations = new Set();
  let phase = 'opening';
  let run = 0;
  let ready = false;
  let disposed = false;
  let base;

  const viewport = () => ({ left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight });
  const setPhase = value => {
    phase = value;
    modal.dataset.certificatePhase = value;
    overlay.dataset.certificatePhase = value;
  };
  const clearAnimations = () => {
    run++;
    animations.forEach(animation => animation.cancel());
    animations.clear();
  };
  const clearFlight = () => {
    flight.style.visibility = 'hidden';
    flight.style.willChange = '';
    flight.replaceChildren();
  };
  const restoreOrigin = () => { if (origin.owner) origin.owner.style.visibility = originalVisibility; };
  const finishOpen = () => {
    if (disposed || phase === 'closing' || phase === 'closed') return;
    setPhase('open');
    clearAnimations();
    clearFlight();
    if (!ready) { ready = true; onReady(); }
  };
  const finishClose = () => {
    if (disposed || phase === 'closed') return;
    setPhase('closed');
    clearAnimations();
    clearFlight();
    restoreOrigin();
    onExit();
  };
  const animate = (element, keyframes, duration, delay = 0) => {
    const animation = element.animate(keyframes, { duration, delay, easing: EASING, fill: 'both' });
    animation.finished.catch(() => {});
    animations.add(animation);
    return animation;
  };
  const after = (animation, callback) => {
    const token = run;
    animation.finished.then(() => { if (!disposed && token === run) callback(); }, () => {});
  };
  const positionFlight = (box, image) => {
    base = box;
    Object.assign(flight.style, {
      left: `${box.x - box.width / 2}px`, top: `${box.y - box.height / 2}px`,
      width: `${box.width}px`, height: `${box.height}px`,
      visibility: 'visible', willChange: 'transform, opacity',
    });
    const clone = image.cloneNode(false);
    clone.removeAttribute('srcset');
    clone.removeAttribute('sizes');
    clone.removeAttribute('class');
    clone.removeAttribute('id');
    clone.setAttribute('alt', '');
    clone.setAttribute('draggable', 'false');
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('style', 'display:block;position:static;width:100%;height:100%;padding:0;object-fit:contain');
    flight.replaceChildren(clone);
  };
  const sourceBox = () => {
    const current = findOrigin(launcher);
    const box = measureImage(current.image, current.angle);
    if (!origin.owner?.isConnected || !visibleBox(box, viewport())) return null;
    const boardViewport = origin.owner.closest('.certificate-board-viewport');
    if (boardViewport && !visibleBox(box, boardViewport.getBoundingClientRect())) return null;
    return box;
  };
  const canAnimate = () => !preference.matches && !document.hidden && typeof modal.animate === 'function';

  const open = () => {
    if (!canAnimate()) { finishOpen(); return; }
    try {
      const source = sourceBox();
      const target = measureImage(preview, 0, source ? source.width / source.height : 0);
      let arrival;
      if (source && target && visibleBox(target, viewport())) {
        positionFlight(target, origin.image);
        origin.owner.style.visibility = 'hidden';
        arrival = animate(flight, [
          { transform: certificateFlightTransform(source, target), opacity: 1 },
          { transform: 'none', opacity: 1 },
        ], OPEN_DURATION);
      }
      const fade = animate(modal, [{ opacity: 0 }, { opacity: 1 }], arrival ? 330 : 180, arrival ? 90 : 0);
      animate(overlay, [{ opacity: 0 }, { opacity: 1 }], arrival ? OPEN_DURATION : 180);
      after(arrival ?? fade, finishOpen);
    } catch { finishOpen(); }
  };
  const close = () => {
    if (disposed || phase === 'closing' || phase === 'closed') return;
    if (!canAnimate()) { finishClose(); return; }
    try {
      // Read the in-flight pose before canceling, so an early close reverses smoothly.
      const currentTransform = phase === 'opening' && flight.firstElementChild ? getComputedStyle(flight).transform : null;
      const modalOpacity = getComputedStyle(modal).opacity;
      const overlayOpacity = getComputedStyle(overlay).opacity;
      const source = sourceBox();
      const target = currentTransform ? base : measureImage(preview, 0, source ? source.width / source.height : 0);
      clearAnimations();
      setPhase('closing');
      let departure;
      if (source && target && visibleBox(target, viewport())) {
        if (!currentTransform) positionFlight(target, preview.complete && preview.naturalWidth ? preview : origin.image);
        origin.owner.style.visibility = 'hidden';
        departure = animate(flight, [
          { transform: currentTransform ?? 'none', opacity: 1 },
          { transform: certificateFlightTransform(source, target), opacity: 1 },
        ], CLOSE_DURATION);
      } else clearFlight();
      animate(modal, [{ opacity: modalOpacity }, { opacity: 0 }], departure ? 240 : 150);
      const fade = animate(overlay, [{ opacity: overlayOpacity }, { opacity: 0 }], departure ? CLOSE_DURATION : 150);
      after(departure ?? fade, finishClose);
    } catch { finishClose(); }
  };
  const onResize = () => { if (phase === 'closing') finishClose(); else if (phase === 'opening') finishOpen(); };
  const onPreference = () => { if (preference.matches) onResize(); };
  const onVisibility = () => { if (document.hidden) onResize(); };
  window.addEventListener('resize', onResize);
  preference.addEventListener('change', onPreference);
  document.addEventListener('visibilitychange', onVisibility);
  open();

  return {
    close,
    dispose: () => {
      disposed = true;
      clearAnimations();
      clearFlight();
      restoreOrigin();
      window.removeEventListener('resize', onResize);
      preference.removeEventListener('change', onPreference);
      document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
