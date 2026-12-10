'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/site';

const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

function loadGTM() {
  if (window.__gtm) return; window.__gtm = 1;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + SITE.gtm; document.head.appendChild(s);
}

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const c = get('consent');
    if (c === 'yes') loadGTM(); else if (!c) setShow(true);
    const open = (e) => { if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); setShow(true); } };
    document.addEventListener('click', open); return () => document.removeEventListener('click', open);
  }, []);
  const choose = (v) => { set('consent', v); setShow(false); if (v === 'yes') loadGTM(); };
  return (
    <div className={'cookie' + (show ? ' show' : '')} role="region" aria-label="Cookie consent">
      <p>We use analytics cookies to understand which pages help visitors. Nothing is set until you accept. <Link href="/cookies">Cookie policy</Link></p>
      <div className="row"><button className="btn" type="button" onClick={() => choose('yes')}>Accept</button><button className="btn ghost" type="button" onClick={() => choose('no')}>Decline</button></div>
    </div>
  );
}
