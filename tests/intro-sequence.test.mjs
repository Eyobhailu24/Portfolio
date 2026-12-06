import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { createIntroTimeline, introBootstrap, introPhaseAt, INTRO_STORAGE_KEY, INTRO_TIMING } from '../lib/intro-sequence.mjs';

function clock() {
  let time = 1000;
  let nextId = 0;
  const timers = new Map();
  return {
    now: () => time,
    schedule: (callback, delay) => { timers.set(++nextId, { callback, at: time + delay }); return nextId; },
    cancel: id => timers.delete(id),
    advance: elapsed => {
      const end = time + elapsed;
      while (true) {
        const next = [...timers.entries()].filter(([, timer]) => timer.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!next) break;
        timers.delete(next[0]);
        time = next[1].at;
        next[1].callback();
      }
      time = end;
    },
    delayedAdvance: elapsed => {
      time += elapsed;
      [...timers.entries()].filter(([, timer]) => timer.at <= time).forEach(([id, timer]) => {
        if (!timers.has(id)) return;
        timers.delete(id);
        timer.callback();
      });
    },
    get pending() { return timers.size; },
  };
}

function timeline(elapsed = 0) {
  const time = clock();
  const phases = [];
  let completions = 0;
  const sequence = createIntroTimeline({
    ...time, startedAt: time.now() - elapsed,
    onPhase: phase => phases.push(phase),
    onComplete: () => completions++,
  });
  return { time, phases, sequence, get completions() { return completions; } };
}

test('the three acts and handoff follow one 5.2-second timeline', () => {
  const run = timeline();
  assert.deepEqual(run.phases, ['mark']);
  run.time.advance(1500);
  assert.deepEqual(run.phases, ['mark', 'craft']);
  run.time.advance(1500);
  assert.equal(run.phases.at(-1), 'signature');
  run.time.advance(1800);
  assert.equal(run.phases.at(-1), 'exit');
  assert.equal(run.completions, 0);
  run.time.advance(400);
  assert.equal(run.completions, 1);
  assert.equal(run.time.pending, 0);
  run.sequence.dismiss();
  assert.equal(run.completions, 1);
});

test('skip at any phase cancels all future work and completes exactly once', () => {
  for (const elapsed of [0, 1700, 3400, 4900]) {
    const run = timeline(elapsed);
    run.sequence.dismiss();
    run.sequence.dismiss();
    assert.equal(run.completions, 1);
    assert.equal(run.time.pending, 0);
    run.time.advance(6000);
    assert.equal(run.completions, 1);
  }
});

test('late hydration resumes the current phase and expires without replaying old acts', () => {
  const run = timeline(3400);
  assert.deepEqual(run.phases, ['signature']);
  run.time.advance(1800);
  assert.equal(run.completions, 1);
  const expired = timeline(INTRO_TIMING.end + 100);
  assert.equal(expired.completions, 1);
  assert.deepEqual(expired.phases, []);
  assert.equal(expired.time.pending, 0);
});

test('cleanup cancels timers without announcing completion during effect replay', () => {
  const run = timeline();
  run.sequence.cancel();
  assert.equal(run.time.pending, 0);
  run.time.advance(6000);
  assert.equal(run.completions, 0);
  assert.deepEqual(run.phases, ['mark']);
});

test('throttled timers skip obsolete phases and never emit the same phase twice', () => {
  const run = timeline();
  run.time.delayedAdvance(3200);
  assert.deepEqual(run.phases, ['mark', 'signature']);
  run.time.delayedAdvance(5000);
  assert.equal(run.completions, 1);
  assert.equal(run.time.pending, 0);
});

function bootstrap({ hash = '', reduced = false, blockedStorage = false, initial = [] } = {}) {
  const time = clock();
  const html = { dataset: {} };
  const storage = new Map(initial);
  const events = [];
  const context = {
    document: { documentElement: html }, location: { hash },
    matchMedia: () => ({ matches: reduced }),
    sessionStorage: {
      getItem: key => { if (blockedStorage) throw Error('Storage unavailable'); return storage.get(key); },
      setItem: (key, value) => { if (blockedStorage) throw Error('Storage unavailable'); storage.set(key, value); },
    },
    Date: { now: time.now }, setTimeout: time.schedule,
    window: { dispatchEvent: event => events.push(event.type) },
    Event: class { constructor(type) { this.type = type; } },
  };
  const open = () => vm.runInNewContext(introBootstrap, context);
  open();
  return { html, storage, events, time, open };
}

test('bootstrap shows the upgraded intro once per session despite the old seen flag', () => {
  const run = bootstrap({ initial: [['eh-intro-seen', '1']] });
  assert.equal(run.html.dataset.intro, 'running');
  assert.equal(run.storage.get(INTRO_STORAGE_KEY), '1');
  run.open();
  assert.equal(run.html.dataset.intro, 'skip');
});

test('deep links and reduced motion bypass the intro without consuming its first visit', () => {
  for (const options of [{ hash: '#projects' }, { reduced: true }]) {
    const run = bootstrap(options);
    assert.equal(run.html.dataset.intro, 'skip');
    assert.equal(run.storage.has(INTRO_STORAGE_KEY), false);
    assert.equal(run.time.pending, 0);
  }
});

test('blocked storage still allows the sequence and its deadline releases failed hydration', () => {
  const run = bootstrap({ blockedStorage: true });
  assert.equal(run.html.dataset.intro, 'running');
  run.time.advance(5300);
  assert.equal(run.html.dataset.intro, 'done');
  assert.deepEqual(run.events, ['portfolio:intro-complete']);
});

test('an old bootstrap deadline cannot dismiss a more recent replay', () => {
  const run = bootstrap();
  run.time.advance(3000);
  run.html.dataset.introStarted = String(run.time.now());
  run.time.advance(2300);
  assert.equal(run.html.dataset.intro, 'running');
  assert.deepEqual(run.events, []);
});

test('phase boundaries select the correct visual state', () => {
  assert.equal(introPhaseAt(-10), 'mark');
  assert.equal(introPhaseAt(1499), 'mark');
  assert.equal(introPhaseAt(1500), 'craft');
  assert.equal(introPhaseAt(3000), 'signature');
  assert.equal(introPhaseAt(4800), 'exit');
  assert.equal(introPhaseAt(5200), 'complete');
});
