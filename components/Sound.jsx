'use client';
import { useEffect, useState } from 'react';
/* Soft click sound on every button and link, generated with Web Audio (no file to download).
   Mute toggle is remembered. */
let ctx;
export function tick(kind) {
  if (typeof window === 'undefined' || !window.__userTouched) return;
  try { if (localStorage.getItem('sound') === 'off') return; } catch (e) {}
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(kind === 'btn' ? 880 : 1200, t);
    o.frequency.exponentialRampToValueAtTime(kind === 'btn' ? 520 : 900, t + 0.06);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.1);
  } catch (e) {}
}
export default function Sound() {
  const [on, setOn] = useState(true);
  useEffect(() => { try { setOn(localStorage.getItem('sound') !== 'off'); } catch (e) {} }, []);
  useEffect(() => {
    if (!on) return;
    const h = (e) => { const el = e.target.closest('a,button,summary,[role=tab],input[type=checkbox],select'); if (el && !el.closest('.snd')) tick(el.matches('.btn,button') ? 'btn' : 'link'); };
    document.addEventListener('pointerdown', h);
    return () => document.removeEventListener('pointerdown', h);
  }, [on]);
  const flip = () => { const n = !on; setOn(n); try { localStorage.setItem('sound', n ? 'on' : 'off'); } catch (e) {} if (n) tick('btn'); };
  return (
    <button type="button" className="snd icon-btn" onClick={flip} aria-pressed={on} aria-label={on ? 'Mute click sounds' : 'Turn on click sounds'} title={on ? 'Sound on' : 'Sound off'}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" stroke="none" />
        {on ? <><path d="M16 9a4 4 0 0 1 0 6" /><path d="M19 6a8 8 0 0 1 0 12" /></> : <path d="m16 9 6 6m0-6-6 6" />}
      </svg>
    </button>
  );
}
