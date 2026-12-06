import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import * as intro from '../lib/intro-sequence.mjs';

const source = readFileSync(new URL('../app/components/motion/PortfolioIntro.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;

// Exercise the component's real effect, with a controlled clock and DOM events.
function mount({ initial = 'running', reduced = false } = {}) {
  let time = 1000;
  let nextId = 0;
  let effect;
  let cleanup;
  let refIndex = 0;
  const timers = new Map();
  const frames = new Map();
  const microtasks = [];
  const events = [];
  class Target {
    listeners = new Map();
    addEventListener(type, callback) {
      if (!this.listeners.has(type)) this.listeners.set(type, new Set());
      this.listeners.get(type).add(callback);
    }
    removeEventListener(type, callback) { this.listeners.get(type)?.delete(callback); }
    dispatchEvent(event) {
      this.listeners.get(event.type)?.forEach(callback => callback(event));
      return true;
    }
    fire(type, extra = {}) { this.dispatchEvent({ type, ...extra }); }
  }
  class Element extends Target {
    dataset = {};
    style = { overflow: '' };
    isConnected = true;
    inert = false;
    textContent = '';
    offsetWidth = 100;
    contains(element) { return element === this || element?.parent === this; }
    focus() { document.activeElement = this; }
  }
  const document = new Target();
  const html = new Element();
  html.dataset = { intro: initial, introPhase: 'mark', introStarted: String(time) };
  html.style.overflow = 'clip';
  const content = new Element();
  const overlay = new Element();
  const button = new Element();
  button.parent = overlay;
  const name = new Element();
  const cipher = new Element();
  const hero = new Element();
  const replay = new Element();
  document.documentElement = html;
  document.hidden = false;
  document.activeElement = null;
  document.getElementById = id => ({ 'portfolio-content': content, 'hero-heading': hero })[id];
  const window = new Target();
  const preference = new Target();
  preference.matches = reduced;
  window.matchMedia = () => preference;
  window.addEventListener('portfolio:intro-complete', () => events.push('complete'));
  const schedule = (callback, delay) => { timers.set(++nextId, { at: time + delay, callback }); return nextId; };
  const cancel = id => timers.delete(id);
  const refs = [overlay, button, name, cipher];
  const loadedModule = { exports: {} };
  const imports = {
    react: { useEffect: callback => { effect = callback; }, useRef: () => ({ current: refs[refIndex++] }) },
    'react/jsx-runtime': { jsx: () => null, jsxs: () => null, Fragment: 'fragment' },
    'lucide-react': { ArrowUpRight: () => null },
    '@/lib/content': { profile: { name: 'Eyob Hailu', role: 'Senior Full Stack Developer' } },
    '@/lib/intro-sequence.mjs': {
      ...intro,
      createIntroTimeline: options => intro.createIntroTimeline({ ...options, now: () => time, schedule, cancel }),
    },
  };
  vm.runInNewContext(compiled, {
    module: loadedModule, exports: loadedModule.exports, require: name => imports[name],
    window, document, HTMLElement: Element, Date: { now: () => time },
    Event: class { constructor(type) { this.type = type; } },
    requestAnimationFrame: callback => { frames.set(++nextId, callback); return nextId; },
    cancelAnimationFrame: id => frames.delete(id), queueMicrotask: callback => microtasks.push(callback),
  });
  loadedModule.exports.PortfolioIntro();
  cleanup = effect();
  const advance = elapsed => {
    const end = time + elapsed;
    while (true) {
      const next = [...timers.entries()].filter(([, timer]) => timer.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
      if (!next) break;
      timers.delete(next[0]);
      time = next[1].at;
      next[1].callback();
    }
    time = end;
  };
  return {
    document, window, preference, content, html, overlay, button, hero, replay, name, cipher, frames, timers, events,
    advance, cleanup: () => cleanup(), remount: () => { cleanup = effect(); },
    flushMicrotasks: () => { microtasks.splice(0).forEach(callback => callback()); },
    flushFrame: () => { const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(callback => callback(time)); },
  };
}

test('automatic completion restores interaction, scroll, and focus after all three phases', () => {
  const page = mount();
  assert.equal(page.content.inert, true);
  assert.equal(page.html.style.overflow, 'hidden');
  assert.equal(page.document.activeElement, page.button);
  page.advance(3000);
  assert.equal(page.html.dataset.introPhase, 'signature');
  page.flushFrame();
  assert.equal(page.name.dataset.decoding, 'true');
  page.advance(2200);
  assert.equal(page.html.dataset.intro, 'done');
  assert.equal(page.content.inert, false);
  assert.equal(page.html.style.overflow, 'clip');
  assert.equal(page.document.activeElement, page.hero);
  assert.equal(page.frames.size, 0);
  assert.deepEqual(page.events, ['complete']);
  page.cleanup();
});

test('Escape and the skip button release the page at every phase', () => {
  for (const elapsed of [0, 1700, 3300, 4900]) {
    for (const input of ['click', 'Escape']) {
      const page = mount();
      page.advance(elapsed);
      if (input === 'click') page.button.fire('click');
      else page.document.fire('keydown', { key: 'Escape', preventDefault() {} });
      assert.equal(page.content.inert, false);
      assert.equal(page.html.dataset.intro, 'done');
      assert.equal(page.html.style.overflow, 'clip');
      assert.equal(page.timers.size, 0);
      assert.equal(page.frames.size, 0);
      page.advance(6000);
      assert.deepEqual(page.events, ['complete']);
      page.cleanup();
    }
  }
});

test('replay runs a fresh sequence and returns focus to its original button', () => {
  const page = mount({ initial: 'skip' });
  page.replay.focus();
  page.window.fire('portfolio:intro-replay');
  assert.equal(page.html.dataset.intro, 'running');
  assert.equal(page.content.inert, true);
  page.advance(5200);
  assert.equal(page.document.activeElement, page.replay);
  assert.equal(page.html.style.overflow, 'clip');
  assert.equal(page.content.inert, false);
  page.cleanup();
});

test('Tab remains inside the intro and reduced-motion changes dismiss it immediately', () => {
  const page = mount();
  let prevented = false;
  page.document.fire('keydown', { key: 'Tab', preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(page.document.activeElement, page.button);
  page.preference.matches = true;
  page.preference.fire('change');
  assert.equal(page.html.dataset.intro, 'done');
  assert.equal(page.content.inert, false);
  page.window.fire('portfolio:intro-replay');
  assert.equal(page.html.dataset.intro, 'done');
  assert.equal(page.timers.size, 0);
  page.cleanup();
});

test('effect replay resumes the current act without extending the intro', () => {
  const page = mount();
  page.advance(1800);
  page.cleanup();
  page.flushMicrotasks();
  assert.equal(page.html.dataset.intro, 'running');
  assert.equal(page.content.inert, false);
  page.remount();
  assert.equal(page.html.dataset.introPhase, 'craft');
  assert.equal(page.content.inert, true);
  page.advance(3400);
  assert.equal(page.html.dataset.intro, 'done');
  assert.deepEqual(page.events, ['complete']);
  page.cleanup();
});

test('leaving the route releases scrolling and the global animation gate', () => {
  const page = mount();
  page.overlay.isConnected = false;
  page.cleanup();
  page.flushMicrotasks();
  assert.equal(page.content.inert, false);
  assert.equal(page.html.style.overflow, 'clip');
  assert.equal(page.html.dataset.intro, 'done');
  assert.equal(page.timers.size, 0);
});

test('the bootstrap fail-safe releases focus without duplicate completion events', () => {
  const page = mount();
  page.html.dataset.intro = 'done';
  page.window.fire('portfolio:intro-complete');
  assert.equal(page.content.inert, false);
  assert.equal(page.html.style.overflow, 'clip');
  assert.equal(page.document.activeElement, page.hero);
  assert.deepEqual(page.events, ['complete']);
  page.cleanup();
});
