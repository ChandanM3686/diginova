'use client';
import { useEffect, useState } from 'react';
import { SITE, wa, gmail } from '@/lib/site';
/* Contact speed dial: one round button. Tap it and WhatsApp, call, email and Instagram fan out; the icon turns into an X. */
const I = {
  wa: <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.1-1.2z" />,
  call: <path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />,
  mail: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></g>,
  ig: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></g>
};
export default function Fab() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && setOpen(false);
    const c = (e) => { if (!e.target.closest('.dial')) setOpen(false); };
    addEventListener('keydown', k); document.addEventListener('pointerdown', c);
    return () => { removeEventListener('keydown', k); document.removeEventListener('pointerdown', c); };
  }, [open]);
  const items = [
    ['wa', 'WhatsApp', wa('Hi, I want to know more about your services'), true],
    ['call', 'Call ' + SITE.phoneShow, 'tel:' + SITE.phone],
    ['mail', 'Email us', gmail(), true],
    ...(SITE.social.instagram ? [['ig', 'Instagram', 'https://www.instagram.com/' + SITE.social.instagram + '/', true]] : [])
  ];
  return (
    <div className={'dial no-print' + (open ? ' open' : '')}>
      <ul id="dial-list" aria-hidden={!open}>
        {items.map(([k, label, href, ext], n) => (
          <li key={k} style={{ '--n': n }}>
            <span className="dial-l">{label}</span>
            <a className={'dial-b d-' + k} href={href} aria-label={label} tabIndex={open ? 0 : -1} {...(ext ? { target: '_blank', rel: 'noopener' } : {})}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">{I[k]}</svg>
            </a>
          </li>
        ))}
      </ul>
      <button type="button" className="dial-t" aria-expanded={open} aria-controls="dial-list" aria-label={open ? 'Close contact options' : 'Contact us'} onClick={() => setOpen((o) => !o)}>
        <span className="dial-ring" aria-hidden="true" /><span className="dial-ring r2" aria-hidden="true" />
        <svg className="dial-ic1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
        <svg className="dial-ic2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
    </div>
  );
}
