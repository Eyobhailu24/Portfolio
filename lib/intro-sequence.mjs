export const INTRO_STORAGE_KEY = 'eh-intro-v2-seen';
export const INTRO_TIMING = Object.freeze({ mark: 0, craft: 1500, signature: 3000, exit: 4800, end: 5200 });

// This runs before the first paint. A deadline also releases the overlay if hydration fails.
export const introBootstrap = `(()=>{const d=document.documentElement;try{const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let seen=false;try{seen=sessionStorage.getItem('${INTRO_STORAGE_KEY}')==='1'}catch{}if(location.hash||reduced||seen){d.dataset.intro='skip';return}d.dataset.intro='running';d.dataset.introPhase='mark';d.dataset.introStarted=String(Date.now());try{sessionStorage.setItem('${INTRO_STORAGE_KEY}','1')}catch{}setTimeout(()=>{if(d.dataset.intro==='running'&&Date.now()-Number(d.dataset.introStarted)>=${INTRO_TIMING.end}){d.dataset.intro='done';d.dataset.introPhase='complete';window.dispatchEvent(new Event('portfolio:intro-complete'))}},${INTRO_TIMING.end + 100})}catch{d.dataset.intro='skip'}})()`;

export function introPhaseAt(elapsed) {
  if (elapsed >= INTRO_TIMING.end) return 'complete';
  if (elapsed >= INTRO_TIMING.exit) return 'exit';
  if (elapsed >= INTRO_TIMING.signature) return 'signature';
  if (elapsed >= INTRO_TIMING.craft) return 'craft';
  return 'mark';
}

/** A single clock shared by the CSS phases, skip control, and page handoff. */
export function createIntroTimeline({ startedAt, onPhase, onComplete, now = Date.now, schedule = setTimeout, cancel = clearTimeout }) {
  const timers = new Set();
  let finished = false;
  let lastPhase;
  const emit = elapsed => {
    const phase = introPhaseAt(elapsed);
    if (phase === lastPhase) return;
    lastPhase = phase;
    onPhase(phase, elapsed);
  };
  const clear = () => { timers.forEach(cancel); timers.clear(); };
  const dismiss = () => {
    if (finished) return;
    finished = true;
    clear();
    onComplete();
  };
  const elapsed = Math.max(0, now() - startedAt);
  if (elapsed >= INTRO_TIMING.end) dismiss();
  else {
    emit(elapsed);
    Object.entries(INTRO_TIMING).forEach(([phase, at]) => {
      if (at <= elapsed) return;
      const timer = schedule(() => {
        timers.delete(timer);
        if (finished) return;
        // Timer throttling in a background tab must never replay stale phases.
        const current = Math.max(0, now() - startedAt);
        if (current >= INTRO_TIMING.end || phase === 'end') dismiss();
        else emit(current);
      }, at - elapsed);
      timers.add(timer);
    });
  }
  return { dismiss, cancel: () => { finished = true; clear(); } };
}
