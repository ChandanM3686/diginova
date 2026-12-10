'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
/* Services: chip row on top, one split card below (photo left, details right).
   Auto-advances every 7s until the visitor picks one. */
export default function ServiceTabs({ items }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((x) => (x + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [auto, items.length]);
  const pick = (n) => { setI(n); setAuto(false); };
  const s = items[i];
  return (
    <div className="sv2">
      <div className="sv2-chips" role="tablist" aria-label="Our services">
        {items.map((it, n) => (
          <button key={it.t} role="tab" type="button" aria-selected={n === i} aria-controls="sv2-panel" className={'sv2-chip' + (n === i ? ' on' : '')} onClick={() => pick(n)}>
            <svg viewBox="0 0 44 44" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{it.icon}</svg>
            <span>{it.t}</span>
            {n === i && auto && <i className="sv2-bar" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div className="sv2-card" id="sv2-panel" role="tabpanel" key={i}>
        <figure className="sv2-img">
          <img src={s.img} alt={s.t} width="1200" height="800" loading="lazy" />
          <figcaption><b>{String(i + 1).padStart(2, '0')}</b><span>/ {String(items.length).padStart(2, '0')}</span></figcaption>
        </figure>
        <div className="sv2-body">
          <h3>{s.t}</h3>
          <p>{s.d}</p>
          <ul>{s.more.map((m, k) => <li key={m} style={{ '--k': k }}>{m}</li>)}</ul>
          <Link className="btn" href={s.href || '/services'}>Explore {s.t.toLowerCase()} <span aria-hidden="true">&rarr;</span></Link>
        </div>
      </div>
    </div>
  );
}
