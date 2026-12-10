'use client';
import { useEffect, useState } from 'react';
import { SITE } from '@/lib/site';
/* Any tel: link opens this popup with the number, then the user taps to dial or copies it */
export default function CallPopup() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const h = (e) => { const a = e.target.closest && e.target.closest('a[href^="tel:"]'); if (!a || a.dataset.dial) return; e.preventDefault(); setCopied(false); setOpen(true); };
    const k = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', h, true); document.addEventListener('keydown', k);
    return () => { document.removeEventListener('click', h, true); document.removeEventListener('keydown', k); };
  }, []);
  if (!open) return null;
  const copy = () => { navigator.clipboard?.writeText(SITE.phone).then(() => setCopied(true)); };
  return (
    <div className="cp-bg" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Call DigiNova">
      <div className="cp" onClick={(e) => e.stopPropagation()}>
        <button className="cp-x" onClick={() => setOpen(false)} aria-label="Close">×</button>
        <small>Call us</small>
        <b className="cp-num">{SITE.phoneShow}</b>
        <span className="cp-note">Mon to Sat, 10 am to 7 pm</span>
        <div className="cp-row">
          <a className="btn" data-dial="1" href={'tel:' + SITE.phone}>Call now</a>
          <button className="btn ghost" onClick={copy}>{copied ? 'Copied' : 'Copy number'}</button>
        </div>
      </div>
    </div>
  );
}
