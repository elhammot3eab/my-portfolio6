import { useCallback, useEffect, useRef, useState } from 'react';
import { SCROLL_SPEEDS, SECTION_ORDER } from '../config.js';

const LAST = SECTION_ORDER.length - 1;
const RAMP_MS = 1200; // gentle ease-in every time scrolling starts or resumes

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

function currentIndex() {
  const probe = window.innerHeight * 0.4;
  let idx = 0;
  SECTION_ORDER.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= probe) idx = i;
  });
  return idx;
}

/**
 * Automatic scrolling: the page glides down at a steady, gentle speed
 * (requestAnimationFrame, so it is smooth on every screen). It stops by itself
 * when the visitor scrolls, touches, clicks or presses navigation keys outside
 * the controls, and when it reaches the end of the page.
 */
export default function usePresentation() {
  const [status, setStatus] = useState('idle'); // idle | playing | paused
  const [speedIdx, setSpeedIdx] = useState(1);
  const statusRef = useRef('idle');
  const speedRef = useRef(1);
  const raf = useRef(0);
  const pos = useRef(0);
  const last = useRef(0);
  const startedAt = useRef(0);
  const jumpUntil = useRef(0);

  const update = useCallback((s) => {
    statusRef.current = s;
    setStatus(s);
  }, []);

  const cancel = useCallback(() => window.cancelAnimationFrame(raf.current), []);

  const loop = useCallback(
    (now) => {
      if (statusRef.current !== 'playing') return;
      const dt = Math.min(64, now - last.current) / 1000;
      last.current = now;
      if (now < jumpUntil.current) {
        pos.current = window.scrollY; // a smooth jump to a section is running: follow it
      } else {
        const ramp = Math.min(1, (now - startedAt.current) / RAMP_MS);
        const eased = ramp * ramp * (3 - 2 * ramp);
        pos.current += SCROLL_SPEEDS[speedRef.current] * eased * dt;
        window.scrollTo({ top: pos.current, behavior: 'instant' });
        if (pos.current >= maxScroll() - 1) {
          update('idle'); // reached the end of the page
          return;
        }
      }
      raf.current = window.requestAnimationFrame(loop);
    },
    [update]
  );

  const play = useCallback(() => {
    cancel();
    pos.current = window.scrollY;
    startedAt.current = performance.now();
    last.current = startedAt.current;
    update('playing');
    raf.current = window.requestAnimationFrame(loop);
  }, [cancel, loop, update]);

  const stop = useCallback(() => {
    cancel();
    if (statusRef.current !== 'idle') update('idle');
  }, [cancel, update]);

  const start = useCallback(() => {
    if (window.scrollY >= maxScroll() - 4) window.scrollTo({ top: 0, behavior: 'instant' });
    play();
  }, [play]);

  const pause = useCallback(() => {
    cancel();
    if (statusRef.current === 'playing') update('paused');
  }, [cancel, update]);

  const resume = useCallback(() => {
    if (statusRef.current === 'paused') play();
  }, [play]);

  const step = useCallback((delta) => {
    const i = Math.min(LAST, Math.max(0, currentIndex() + delta));
    const el = document.getElementById(SECTION_ORDER[i]);
    if (!el) return;
    jumpUntil.current = performance.now() + 1100;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const cycleSpeed = useCallback(() => {
    const n = (speedRef.current + 1) % SCROLL_SPEEDS.length;
    speedRef.current = n;
    setSpeedIdx(n);
  }, []);

  // Stop as soon as the visitor takes over.
  useEffect(() => {
    if (status === 'idle') return undefined;
    const keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar'];
    const inControls = (e) => e.target instanceof Element && e.target.closest('[data-presentation-controls]');
    const onWheel = () => stop();
    const onTouch = (e) => {
      if (!inControls(e)) stop();
    };
    const onPointer = (e) => {
      if (!inControls(e)) stop();
    };
    const onKey = (e) => {
      if (keys.includes(e.key) && !inControls(e)) stop();
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [status, stop]);

  useEffect(() => cancel, [cancel]);

  return {
    status,
    speedIdx,
    start,
    stop,
    pause,
    resume,
    cycleSpeed,
    next: () => step(1),
    prev: () => step(-1),
  };
}
