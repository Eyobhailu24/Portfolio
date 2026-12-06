import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL('../app/components/motion/DossierMotion.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;

// Exercise the actual effect with controlled observer, focus, and frame events.
// This avoids time-based sleeps and doesn't require a browser or new dependencies.
function environment({ reduced = false, intro = 'skip' } = {}) {
  const listeners = new Map();
  const windowListeners = new Map();
  const preferenceListeners = new Map();
  const events = map => ({
    addEventListener: (name, callback) => map.set(name, callback),
    removeEventListener: name => map.delete(name),
  });
  class Word {
    dataset = { deduction: 'decode' };
    isConnected = true;
    source = { textContent: 'Reliable systems.' };
    cipher = { textContent: '' };
    contains(target) { return target === this; }
    hasAttribute(name) { return name === 'data-trace' && this.dataset.trace !== undefined; }
    querySelector(selector) { return selector === '.deduction-source' ? this.source : this.cipher; }
    querySelectorAll() { return []; }
    matches() { return true; }
    closest() { return this; }
  }
  const words = [new Word(), new Word()];
  const html = { dataset: { intro } };
  const document = {
    ...events(listeners), hidden: false, activeElement: null, documentElement: html,
    body: {}, querySelectorAll: () => words,
  };
  const preference = { matches: reduced, ...events(preferenceListeners) };
  const window = { ...events(windowListeners), matchMedia: () => preference, IntersectionObserver: true };
  const observers = [];
  class Observer {
    targets = new Set();
    constructor(callback) { this.callback = callback; observers.push(this); }
    observe(element) { this.targets.add(element); }
    unobserve(element) { this.targets.delete(element); }
    disconnect() { this.targets.clear(); }
  }
  let mutation;
  class Mutations {
    constructor(callback) { mutation = callback; }
    observe() {}
    disconnect() {}
  }
  const frames = new Map();
  let frameId = 0;
  let effect;
  const loadedModule = { exports: {} };
  vm.runInNewContext(compiled, {
    module: loadedModule, exports: loadedModule.exports,
    require: name => name === 'react' ? { useEffect: callback => { effect = callback; } } : { usePathname: () => '/' },
    document, window, HTMLElement: Word, IntersectionObserver: Observer, MutationObserver: Mutations,
    performance: { now: () => 0 },
    requestAnimationFrame: callback => { frames.set(++frameId, callback); return frameId; },
    cancelAnimationFrame: id => frames.delete(id),
  });
  loadedModule.exports.DossierMotion();
  let cleanup = effect();
  const enter = word => observers.at(-1).callback([{ isIntersecting: true, target: word }]);
  const advance = time => {
    const callbacks = [...frames.values()];
    frames.clear();
    callbacks.forEach(callback => callback(time));
  };
  return {
    words, document, html, frames, observers, preference,
    enter, advance, mutation: records => mutation(records),
    cleanup: () => cleanup(), replay: () => { cleanup = effect(); },
    event: name => listeners.get(name)?.({}),
    windowEvent: name => windowListeners.get(name)?.({}),
    focus: word => listeners.get('focusin')?.({ target: word }),
  };
}

test('a visible word resolves once and never mutates the accessible source text', () => {
  const env = environment();
  const word = env.words[0];
  assert.equal(word.dataset.deductionState, 'armed');
  env.enter(word);
  env.advance(100);
  assert.equal(word.dataset.deductionState, 'revealing');
  assert.equal(word.source.textContent, 'Reliable systems.');
  env.advance(800);
  assert.equal(word.dataset.deductionState, 'complete');
  assert.equal(word.cipher.textContent, '');
  assert.equal(env.frames.size, 0);
  assert.equal(env.observers.at(-1).targets.has(word), false);
  env.cleanup();
});

test('development effect replay re-arms unfinished words and cancels old frames', () => {
  const env = environment();
  const word = env.words[0];
  env.enter(word);
  env.advance(100);
  env.cleanup();
  assert.equal(word.dataset.deductionState, undefined);
  assert.equal(word.cipher.textContent, '');
  assert.equal(env.frames.size, 0);
  env.replay();
  assert.equal(word.dataset.deductionState, 'armed');
  env.enter(word);
  env.advance(800);
  assert.equal(word.dataset.deductionState, 'complete');
  env.cleanup();
});

test('reduced motion exposes all words immediately with no scheduled frames', () => {
  const env = environment({ reduced: true });
  env.words.forEach(word => assert.equal(word.dataset.deductionState, 'complete'));
  assert.equal(env.frames.size, 0);
  assert.equal(env.observers[0].targets.size, 0);
  env.cleanup();
});

test('the intro holds the reveals until its completion event', () => {
  const env = environment({ intro: 'running' });
  assert.equal(env.observers[0].targets.size, 0);
  env.html.dataset.intro = 'done';
  env.windowEvent('portfolio:intro-complete');
  assert.equal(env.observers[0].targets.size, 2);
  env.cleanup();
});

test('tab switches finish active words while preserving future section reveals', () => {
  const env = environment();
  env.enter(env.words[0]);
  env.document.hidden = true;
  env.event('visibilitychange');
  assert.equal(env.words[0].dataset.deductionState, 'complete');
  assert.equal(env.words[1].dataset.deductionState, 'armed');
  assert.equal(env.frames.size, 0);
  env.document.hidden = false;
  env.enter(env.words[1]);
  env.advance(800);
  assert.equal(env.words[1].dataset.deductionState, 'complete');
  env.cleanup();
});

test('keyboard focus immediately resolves a word and new filtered content registers', () => {
  const env = environment();
  const word = env.words[0];
  env.enter(word);
  env.focus(word);
  assert.equal(word.dataset.deductionState, 'complete');
  const added = new word.constructor();
  env.mutation([{ addedNodes: [added], removedNodes: [] }]);
  assert.equal(env.observers[0].targets.has(added), true);
  env.mutation([{ addedNodes: [], removedNodes: [added] }]);
  assert.equal(env.observers[0].targets.has(added), false);
  env.cleanup();
});
