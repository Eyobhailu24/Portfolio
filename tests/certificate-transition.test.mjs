import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { fittedCertificateBox, certificateFlightTransform } from '../lib/certificate-transition.mjs';

const code = readFileSync(new URL('../lib/certificate-transition.mjs', import.meta.url), 'utf8').replace(/^export /gm, '');
const flush = async () => { await Promise.resolve(); await Promise.resolve(); };

function rotatedRect(width, height, angle, scale, x = 300, y = 350) {
  const rad = angle * Math.PI / 180;
  const w = (width * Math.abs(Math.cos(rad)) + height * Math.abs(Math.sin(rad))) * scale;
  const h = (width * Math.abs(Math.sin(rad)) + height * Math.abs(Math.cos(rad))) * scale;
  return { left: x - w / 2, top: y - h / 2, width: w, height: h, right: x + w / 2, bottom: y + h / 2 };
}

test('image geometry preserves document proportions through board zoom and rotation', () => {
  for (const angle of [-5, 0, 4]) {
    for (const scale of [.25, .8, 2.2]) {
      const box = fittedCertificateBox({
        rect: rotatedRect(240, 180, angle, scale), width: 240, height: 180,
        aspect: 1.5, angle, padding: { left: 12, right: 12, top: 12, bottom: 12 },
      });
      assert.ok(Math.abs(box.width - 216 * scale) < 1e-8);
      assert.ok(Math.abs(box.width / box.height - 1.5) < 1e-8);
      assert.equal(box.x, 300);
      assert.equal(box.y, 350);
      assert.equal(box.angle, angle);
    }
  }
  assert.equal(fittedCertificateBox({ rect: rotatedRect(0, 0, 0, 1), width: 0, height: 0, aspect: 1 }), null);
  assert.equal(fittedCertificateBox({ rect: rotatedRect(100, 100, 0, 1), width: 100, height: 100, aspect: 0 }), null);
});

test('flight transforms describe the precise source pose relative to the viewer', () => {
  const base = { x: 500, y: 400, width: 600, height: 400, angle: 0 };
  assert.equal(certificateFlightTransform(base, base), 'translate(0px, 0px) rotate(0deg) scale(1, 1)');
  assert.equal(certificateFlightTransform({ x: 200, y: 300, width: 150, height: 100, angle: -5 }, base),
    'translate(-300px, -100px) rotate(-5deg) scale(0.25, 0.25)');
});

function environment({ reduced = false, missing = false, unloaded = false, animateSupported = true } = {}) {
  const allAnimations = [];
  class Target {
    listeners = new Map();
    addEventListener(type, callback) {
      if (!this.listeners.has(type)) this.listeners.set(type, new Set());
      this.listeners.get(type).add(callback);
    }
    removeEventListener(type, callback) { this.listeners.get(type)?.delete(callback); }
    fire(type) { this.listeners.get(type)?.forEach(callback => callback()); }
    get listenerCount() { return [...this.listeners.values()].reduce((sum, set) => sum + set.size, 0); }
  }
  class Animation {
    state = 'running';
    constructor(element, keyframes, options) {
      Object.assign(this, { element, keyframes, options });
      this.finished = new Promise((resolve, reject) => { this.resolve = resolve; this.reject = reject; });
    }
    finish() { if (this.state !== 'running') return; this.state = 'finished'; this.resolve(); }
    cancel() { if (this.state === 'running') this.reject(Error('Canceled')); this.state = 'canceled'; }
  }
  class Element extends Target {
    dataset = {};
    style = { visibility: '', transform: '' };
    isConnected = true;
    children = [];
    naturalWidth = 1200;
    naturalHeight = 800;
    complete = true;
    offsetWidth = 240;
    offsetHeight = 180;
    attributes = new Map();
    rect = rotatedRect(240, 180, -5, .6);
    constructor(name) { super(); this.name = name; }
    animate(keyframes, options) { const animation = new Animation(this, keyframes, options); allAnimations.push(animation); return animation; }
    getBoundingClientRect() { return this.rect; }
    querySelector() { return this.image; }
    closest(selector) {
      if (selector === '.certificate-paper') return this.paper ?? null;
      if (selector === '.certificate-board-viewport') return this.viewport ?? null;
      return null;
    }
    cloneNode() { const clone = new Element(`${this.name}-clone`); clone.clonedFrom = this; return clone; }
    removeAttribute(name) { this.attributes.delete(name); }
    setAttribute(name, value) { this.attributes.set(name, value); }
    replaceChildren(...nodes) { this.children = nodes; }
    get firstElementChild() { return this.children[0] ?? null; }
  }
  const modal = new Element('modal');
  modal.dataset.certificatePhase = 'opening';
  if (!animateSupported) modal.animate = undefined;
  const overlay = new Element('overlay');
  const flight = new Element('flight');
  const preview = new Element('preview');
  preview.offsetWidth = 700;
  preview.offsetHeight = 560;
  preview.rect = rotatedRect(700, 560, 0, 1, 500, 400);
  const paper = new Element('paper');
  paper.dataset.certificateAngle = '-5';
  paper.paper = paper;
  paper.isConnected = !missing;
  paper.style.transform = 'translate(100px, 200px) rotate(-5deg)';
  const image = new Element('thumb');
  if (unloaded) { image.naturalWidth = 0; image.naturalHeight = 0; }
  paper.image = image;
  const preference = new Target();
  preference.matches = reduced;
  const window = new Target();
  window.innerWidth = 1440;
  window.innerHeight = 1000;
  window.matchMedia = () => preference;
  const document = new Target();
  document.hidden = false;
  const results = { ready: 0, exited: 0 };
  const exports = {};
  vm.runInNewContext(`${code}\nexports.createCertificateTransition=createCertificateTransition;`, {
    exports, window, document,
    getComputedStyle: element => ({
      paddingLeft: '0', paddingRight: '0', paddingTop: '0', paddingBottom: '0',
      opacity: element.computedOpacity ?? '1', transform: element.computedTransform ?? 'none',
    }),
  });
  const controller = exports.createCertificateTransition({
    modal, overlay, preview, flight, launcher: paper,
    onReady: () => results.ready++, onExit: () => results.exited++,
  });
  return {
    controller, results, modal, overlay, flight, preview, paper, image, window, document, preference, allAnimations,
    latestFlight: () => allAnimations.filter(animation => animation.element === flight).at(-1),
    latestOverlay: () => allAnimations.filter(animation => animation.element === overlay).at(-1),
  };
}

test('opening defers text reveals until arrival and releases all idle animation resources', async () => {
  const page = environment();
  assert.equal(page.results.ready, 0);
  assert.equal(page.paper.style.visibility, 'hidden');
  assert.equal(page.flight.children.length, 1);
  assert.equal(page.latestFlight().options.duration, 450);
  page.latestFlight().finish();
  await flush();
  assert.equal(page.modal.dataset.certificatePhase, 'open');
  assert.equal(page.results.ready, 1);
  assert.equal(page.flight.children.length, 0);
  assert.equal(page.flight.style.willChange, '');
  assert.equal(page.allAnimations.some(animation => animation.state === 'running'), false);
  assert.equal(page.paper.style.transform, 'translate(100px, 200px) rotate(-5deg)');
  page.controller.dispose();
});

test('closing uses the preview, waits for its return, and restores the source exactly once', async () => {
  const page = environment();
  page.latestFlight().finish();
  await flush();
  page.controller.close();
  assert.equal(page.modal.dataset.certificatePhase, 'closing');
  assert.equal(page.results.exited, 0);
  assert.equal(page.flight.firstElementChild.clonedFrom, page.preview);
  assert.equal(page.latestFlight().options.duration, 350);
  page.controller.close();
  page.latestFlight().finish();
  await flush();
  assert.equal(page.results.exited, 1);
  assert.equal(page.paper.style.visibility, '');
  assert.equal(page.flight.children.length, 0);
  page.controller.close();
  assert.equal(page.results.exited, 1);
  page.controller.dispose();
});

test('an early close reverses the current pose without finishing the opening callback', async () => {
  const page = environment();
  const pose = 'matrix(0.4, 0, 0, 0.4, -120, 80)';
  page.flight.computedTransform = pose;
  page.controller.close();
  assert.equal(page.latestFlight().keyframes[0].transform, pose);
  page.latestFlight().finish();
  await flush();
  assert.equal(page.results.ready, 0);
  assert.equal(page.results.exited, 1);
  assert.equal(page.paper.style.visibility, '');
  page.controller.dispose();
});

test('missing or unloaded source images use a short fade instead of invalid geometry', async () => {
  for (const options of [{ missing: true }, { unloaded: true }]) {
    const page = environment(options);
    assert.equal(page.latestFlight(), undefined);
    page.allAnimations.find(animation => animation.element === page.modal).finish();
    await flush();
    assert.equal(page.results.ready, 1);
    page.controller.close();
    assert.equal(page.latestOverlay().options.duration, 150);
    page.latestOverlay().finish();
    await flush();
    assert.equal(page.results.exited, 1);
    page.controller.dispose();
  }
});

test('reduced motion and unsupported animation APIs expose and close the viewer immediately', () => {
  for (const options of [{ reduced: true }, { animateSupported: false }]) {
    const page = environment(options);
    assert.equal(page.results.ready, 1);
    assert.equal(page.allAnimations.length, 0);
    assert.equal(page.paper.style.visibility, '');
    page.controller.close();
    assert.equal(page.results.exited, 1);
    page.controller.dispose();
  }
});

test('resizing or changing motion preference settles the current transition safely', () => {
  const page = environment();
  page.window.fire('resize');
  assert.equal(page.results.ready, 1);
  assert.equal(page.flight.children.length, 0);
  page.controller.close();
  page.preference.matches = true;
  page.preference.fire('change');
  assert.equal(page.results.exited, 1);
  assert.equal(page.paper.style.visibility, '');
  page.controller.dispose();
});

test('a source removed while viewing falls back to a clean close', async () => {
  const page = environment();
  page.latestFlight().finish();
  await flush();
  page.paper.isConnected = false;
  page.controller.close();
  assert.equal(page.flight.children.length, 0);
  page.latestOverlay().finish();
  await flush();
  assert.equal(page.results.exited, 1);
  page.controller.dispose();
});

test('unmounting cancels pending callbacks, restores the board, and removes event listeners', async () => {
  const page = environment();
  page.controller.dispose();
  await flush();
  assert.equal(page.results.ready, 0);
  assert.equal(page.results.exited, 0);
  assert.equal(page.paper.style.visibility, '');
  assert.equal(page.flight.children.length, 0);
  assert.equal(page.window.listenerCount + page.document.listenerCount + page.preference.listenerCount, 0);
  assert.equal(page.allAnimations.some(animation => animation.state === 'running'), false);
});
