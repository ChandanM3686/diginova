'use client';
import { useEffect, useRef, useState } from 'react';
import { STEPS } from '@/lib/content';
/* Process: sticky photo + summary on the left, vertical timeline on the right that fills as you scroll. */
export default function Process() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let tk = 0;
    const calc = () => { tk = 0; const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(), vh = innerHeight; setP(Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height))); };
    const on = () => { if (!tk) tk = requestAnimationFrame(calc); };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return (
    <div className="pr2">
      <aside className="pr2-side">
        <figure><img src="/img/meet.webp" alt="Planning a website project with a client" width="1200" height="800" loading="lazy" /></figure>
        <div className="pr2-note"><b>3 days</b><span>from first call to a live website, with a fixed price agreed on day 0.</span></div>
      </aside>
      <ol className="pr2-list" ref={ref} style={{ '--p': p }}>
        <span className="pr2-rail" aria-hidden="true"><span /></span>
        {STEPS.map(([t, h, d], i) => (
          <li key={t} className={'pr2-step' + (p >= i / STEPS.length ? ' lit' : '')}>
            <span className="pr2-num" aria-hidden="true">{i + 1}</span>
            <div className="pr2-card"><span className="pr2-day">{t}</span><h3>{h}</h3><p>{d}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
