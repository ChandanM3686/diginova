'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const LINKS = [['/services', 'Services'], ['/ai-agents', 'AI Agents'], ['/pricing', 'Pricing'], ['/work', 'Work'], ['/about', 'About'], ['/faq', 'FAQ']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  const [active, setActive] = useState('');
  const [ind, setInd] = useState({ x: 0, w: 0, o: 0 });
  const nav = useRef(null);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false);
    const s = () => { const v = scrollY > 40; setSmall((o) => (o === v ? o : v)); };
    s(); addEventListener('keydown', k); addEventListener('scroll', s, { passive: true });
    setActive(LINKS.find(([h]) => path.startsWith(h))?.[0] || '');
    return () => { removeEventListener('keydown', k); removeEventListener('scroll', s); };
  }, [path]);
  const place = (el) => { if (!el || !nav.current) return setInd((v) => ({ ...v, o: 0 })); const a = el.getBoundingClientRect(), b = nav.current.getBoundingClientRect(); setInd({ x: a.left - b.left, w: a.width, o: 1 }); };
  useEffect(() => { place(nav.current?.querySelector(`[data-id="${active}"]`)); }, [active, small]);
  const close = () => setOpen(false);
  return (
    <header className={'hdr' + (small ? ' small' : '')}>
      <div className="wrap">
        <Logo />
        <nav ref={nav} className={'nav' + (open ? ' open' : '')} id="nav" aria-label="Main" onMouseLeave={() => place(nav.current?.querySelector(`[data-id="${active}"]`))}>
          {LINKS.map(([id, t], i) => (
            <Link key={id} href={id} data-id={id} style={{ "--i": i }} aria-current={active === id ? "page" : undefined} onClick={close} onMouseEnter={(e) => place(e.currentTarget)}>
              <span className="roll-txt" data-t={t}><span>{t}</span></span>
            </Link>
          ))}
          <span className="nav-ind" aria-hidden="true" style={{ transform: `translateX(${ind.x}px)`, width: ind.w, opacity: ind.o }} />
          <Link className="btn" href="/contact" onClick={close} style={{ '--i': LINKS.length }}>Free consultation</Link>
        </nav>
        <button className="icon-btn search-btn" type="button" aria-label="Search the site" onClick={() => dispatchEvent(new Event('open-search'))}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        </button>
        <button className={'icon-btn menu-btn' + (open ? ' x' : '')} type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <span className="burger" aria-hidden="true"><i /><i /><i /></span>
        </button>
      </div>
    </header>
  );
}
