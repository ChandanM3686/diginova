'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SEARCH, track } from '@/lib/site';

export default function SearchDialog() {
  const dlg = useRef(null), inp = useRef(null);
  const [q, setQ] = useState('');
  useEffect(() => {
    const open = () => { setQ(''); dlg.current?.showModal(); setTimeout(() => inp.current?.focus(), 0); track('open_search'); };
    const key = (e) => {
      if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
    };
    addEventListener('open-search', open); addEventListener('keydown', key);
    return () => { removeEventListener('open-search', open); removeEventListener('keydown', key); };
  }, []);
  const s = q.trim().toLowerCase();
  const hits = SEARCH.filter((x) => !s || (x.t + ' ' + x.d).toLowerCase().includes(s));
  const close = () => dlg.current?.close();
  return (
    <dialog ref={dlg} aria-label="Search the site">
      <div className="dlg">
        <label htmlFor="searchInput">Search this site</label>
        <input ref={inp} id="searchInput" type="search" placeholder="Try chatbot, price, refund" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
        <ul id="results">
          {hits.length ? hits.map((x) => <li key={x.t}><Link href={x.u} onClick={close}>{x.t}<small>{x.d}</small></Link></li>)
            : <li><p>No results. Try &quot;chatbot&quot;, &quot;price&quot; or &quot;refund&quot;.</p></li>}
        </ul>
        <div className="row" style={{ justifyContent: 'flex-end', marginTop: 12 }}><button className="btn ghost" type="button" onClick={close}>Close</button></div>
      </div>
    </dialog>
  );
}
