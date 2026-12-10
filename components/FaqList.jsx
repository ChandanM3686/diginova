'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE, wa } from '@/lib/site';
/* FAQ: photo + help card on one side, accordion on the other. Only one answer open at a time. */
export default function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  const path = usePathname();
  return (
    <div className="fq2">
      <aside className="fq2-side">
        <figure><img src="/img/biz.webp" alt="Business owner happy with the result" width="1200" height="800" loading="lazy" /></figure>
        <div className="fq2-help">
          <b>Still have a question?</b>
          <span>Talk to the person building your website. Reply within a few hours.</span>
          <div className="row"><a className="btn" href={wa()} rel="noopener">WhatsApp us</a><a className="btn ghost" href={'tel:' + SITE.phone}>Call</a></div>
        </div>
      </aside>
      <div className="fq2-list">
        {items.map(([q, a], n) => {
          const on = open === n;
          return (
            <div key={q} className={'fq2-item' + (on ? ' on' : '')}>
              <h3><button type="button" aria-expanded={on} aria-controls={'fq-a' + n} id={'fq-q' + n} onClick={() => setOpen(on ? -1 : n)}>
                <span className="fq2-n">{String(n + 1).padStart(2, '0')}</span><span className="fq2-q">{q}</span><i className="fq2-ic" aria-hidden="true" />
              </button></h3>
              <div className="fq2-a" id={'fq-a' + n} role="region" aria-labelledby={'fq-q' + n}><div><p>{a}</p></div></div>
            </div>
          );
        })}
        {path !== '/faq' && <p className="fq2-more">More answers on the <Link href="/faq">FAQ page</Link>.</p>}
      </div>
    </div>
  );
}
