'use client';
import { useEffect, useRef, useState } from 'react';
import { Mark } from './Logo';
/* Pull to refresh: touch-drag down at the top of the page (phones), or keep scrolling up at the top (desktop wheel).
   A logo badge drops in with a stretch, a ring fills as you pull, then it spins and the page reloads. */
const GO = 90, MAX = 130;
export default function PullToRefresh() {
  const [pull, setPull] = useState(0);
  const [busy, setBusy] = useState(false);
  const st = useRef(null), wheel = useRef(0), wt = useRef(0);
  useEffect(() => {
    const top = () => window.scrollY <= 0 && !document.querySelector('dialog[open]') && !document.querySelector('.nav.open');
    const fire = () => { setBusy(true); setPull(GO); setTimeout(() => location.reload(), 900); };
    const ts = (e) => { if (top()) st.current = e.touches[0].clientY; };
    const tm = (e) => { if (st.current == null) return; const d = e.touches[0].clientY - st.current; setPull(d > 0 && top() ? Math.min(MAX, d * 0.55) : 0); };
    const te = () => { if (st.current == null) return; st.current = null; setPull((p) => { if (p >= GO) { fire(); return GO; } return 0; }); };
    const wh = (e) => {
      if (busy || !top() || e.deltaY >= 0) { wheel.current = 0; return; }
      wheel.current = Math.min(MAX, wheel.current - e.deltaY * 0.25); setPull(wheel.current);
      clearTimeout(wt.current);
      if (wheel.current >= MAX) { wheel.current = 0; fire(); return; }
      wt.current = setTimeout(() => { wheel.current = 0; setPull(0); }, 350);
    };
    addEventListener('touchstart', ts, { passive: true }); addEventListener('touchmove', tm, { passive: true }); addEventListener('touchend', te); addEventListener('wheel', wh, { passive: true });
    return () => { removeEventListener('touchstart', ts); removeEventListener('touchmove', tm); removeEventListener('touchend', te); removeEventListener('wheel', wh); };
  }, [busy]);
  const r = Math.min(1, pull / GO);
  if (!pull && !busy) return null;
  return (
    <div className="ptr2" style={{ transform: `translate(-50%, ${Math.min(pull, MAX) - 30}px) scale(${0.6 + r * 0.4})` }} role="status" aria-live="polite">
      <svg className={'ptr-ring' + (busy ? ' spin' : '')} viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="28" className="bg" /><circle cx="32" cy="32" r="28" className="fg" style={{ strokeDashoffset: 176 - 176 * r }} />
      </svg>
      <span className={'ptr-logo' + (busy ? ' bounce' : '')}><Mark size={34} /></span>
      <span className="ptr-txt">{busy ? 'Refreshing' : r >= 1 ? 'Release to refresh' : 'Pull to refresh'}</span>
    </div>
  );
}
