'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/site';

/* Scroll progress, reveal animations, UTM capture, click tracking, hero tilt */
export default function SiteEffects() {
  const path = usePathname();

  useEffect(() => {
    const bar = document.getElementById('progress');
    const on = () => { const h = document.documentElement, m = h.scrollHeight - h.clientHeight; if (bar) bar.style.width = (m > 0 ? h.scrollTop / m * 100 : 0) + '%'; };
    on(); addEventListener('scroll', on, { passive: true });

    const qs = new URLSearchParams(location.search), utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => { if (qs.get(k)) utm[k] = qs.get(k).slice(0, 80); });
    try { if (Object.keys(utm).length && !localStorage.getItem('utm')) localStorage.setItem('utm', JSON.stringify(utm)); } catch (e) {}

    const click = (e) => {
      const a = e.target.closest('a'); if (!a) return;
      const h = a.getAttribute('href') || '';
      if (h.startsWith('tel:')) track('click_call'); else if (h.includes('wa.me')) track('click_whatsapp'); else if ((h.startsWith('mailto:') || h.includes('mail.google.com'))) track('click_email');
    };
    document.addEventListener('click', click);
    return () => { removeEventListener('scroll', on); document.removeEventListener('click', click); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('no-js');
    const els = document.querySelectorAll('.rv:not(.in)');
    els.forEach((el) => { const sib = [...el.parentElement.children].filter((c) => c.classList.contains('rv')); const i = sib.indexOf(el); if (sib.length > 1 && !el.style.transitionDelay) el.style.transitionDelay = Math.min(i, 7) * 90 + 'ms'; });
    document.querySelectorAll('.stagger').forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty('--si', i)));
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
    /* Reveal plays every time: scrolling down elements rise up, scrolling back up they drop in from above. */
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      const t = en.target;
      if (en.isIntersecting) t.classList.add('in');
      else { t.classList.remove('in'); t.classList.toggle('up', en.boundingClientRect.top < 0); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType !== 1) return; if (n.classList.contains('rv')) io.observe(n); n.querySelectorAll('.rv').forEach((x) => io.observe(x)); })));
    mo.observe(document.body, { childList: true, subtree: true });

    const art = document.querySelector('.hero-art');
    let cleanTilt = () => {};
    if (art && matchMedia('(hover:hover)').matches) {
      const s = art.querySelector('svg');
      const mv = (e) => { const r = art.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; s.style.animation = 'none'; s.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`; };
      const lv = () => { s.style.transform = ''; s.style.animation = ''; };
      art.addEventListener('pointermove', mv); art.addEventListener('pointerleave', lv);
      cleanTilt = () => { art.removeEventListener('pointermove', mv); art.removeEventListener('pointerleave', lv); };
    }
    return () => { io.disconnect(); mo.disconnect(); cleanTilt(); };
  }, [path]);

  return <div id="progress" aria-hidden="true" />;
}
