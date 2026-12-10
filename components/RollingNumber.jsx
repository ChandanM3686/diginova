'use client';
import { useEffect, useRef, useState } from 'react';
/* Odometer style: each digit rolls up into place when scrolled into view */
export default function RollingNumber({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!('IntersectionObserver' in window)) { setGo(true); return; }
    const io = new IntersectionObserver(([e]) => { setGo(e.isIntersecting) }, { threshold: 0.6 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const chars = String(value).split('');
  return (
    <span ref={ref} className="roll" aria-label={prefix + value + suffix}>
      <span aria-hidden="true">{prefix}</span>
      {chars.map((c, i) => /\d/.test(c)
        ? <span key={i} className="roll-d" aria-hidden="true"><span className="roll-s" style={{ transform: `translateY(${go ? -Number(c) * 10 : 0}%)`, transitionDelay: i * 90 + 'ms' }}>{'0123456789'.split('').map((d) => <span key={d}>{d}</span>)}</span></span>
        : <span key={i} aria-hidden="true">{c}</span>)}
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
