'use client';
import { useEffect, useRef, useState } from 'react';
import { WORK } from '@/lib/site';
import { tick } from './Sound';
/* Native scroll-snap carousel: prev/next, arrow keys, dots, autoplay that pauses on hover or touch */
export default function WorkCarousel() {
  const track = useRef(null);
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i) => { const el = track.current; if (!el) return; const n = (i + WORK.length) % WORK.length; const c = el.children[n]; if (!c) return;
    /* scroll only the track sideways; scrollIntoView would also move the whole page */
    el.scrollTo({ left: c.offsetLeft - (el.clientWidth - c.clientWidth) / 2, behavior: 'smooth' }); };
  const [seen, setSeen] = useState(false);
  const first = useRef(true);
  useEffect(() => { const t = () => { window.__userTouched = true; }; addEventListener('pointerdown', t, { once: true }); addEventListener('keydown', t, { once: true }); return () => { removeEventListener('pointerdown', t); removeEventListener('keydown', t); }; }, []);
  useEffect(() => { if (first.current) { first.current = false; return; } tick('link'); }, [cur]);
  useEffect(() => { const el = track.current; if (!el) return; const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.5 }); io.observe(el); return () => io.disconnect(); }, []);
  useEffect(() => {
    const el = track.current; if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setCur(Number(e.target.dataset.i)); }), { root: el, threshold: 0.6 });
    [...el.children].forEach((c) => io.observe(c)); return () => io.disconnect();
  }, []);
  useEffect(() => { if (paused || !seen) return; const t = setInterval(() => go(cur + 1), 4500); return () => clearInterval(t); }, [cur, paused, seen]);
  return (
    <div className="car" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } }}>
      <div className="car-track" ref={track} tabIndex={0} aria-label="Project carousel, use arrow keys" role="region">
        {WORK.map((w, i) => (
          <article key={w.u} data-i={i} className={'car-item' + (i === cur ? ' on' : '')} aria-label={`${i + 1} of ${WORK.length}: ${w.n}`}>
            <a href={w.u} rel="noopener" target="_blank">
              <span className="frame"><span className="bar" aria-hidden="true"><i /><i /><i /><em>{w.u.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}</em></span>
                <img src={w.img} alt={`${w.n} website homepage`} width="960" height="507" loading="lazy" /></span>
              <span className="car-tx"><span className="tags">{w.tags.map((t) => <span key={t}>{t}</span>)}</span><h3>{w.n} <span aria-hidden="true">&#8599;</span></h3><p>{w.d}</p></span>
            </a>
          </article>
        ))}
      </div>
      <div className="car-ctl">
        <button type="button" className="neu-btn" aria-label="Previous project" onClick={() => go(cur - 1)}>&#8592;</button>
        <div className="car-dots">{WORK.map((w, i) => <button key={w.u} type="button" className={i === cur ? 'on' : ''} aria-label={'Show ' + w.n} aria-current={i === cur} onClick={() => go(i)} />)}</div>
        <button type="button" className="neu-btn" aria-label="Next project" onClick={() => go(cur + 1)}>&#8594;</button>
      </div>
    </div>
  );
}
