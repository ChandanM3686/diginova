import Link from 'next/link';
import ContactForm from './ContactForm';
import CopyButton from './CopyButton';
import RollingNumber from './RollingNumber';
import Priorities from './Priorities';
import Showcase from './Showcase';
import WorkCarousel from './WorkCarousel';
import JsonLd from './JsonLd';
import { SITE, FAQ, wa, gmail } from '@/lib/site';
import FaqList from './FaqList';
import { TICKS, ADDONS } from '@/lib/content';
import Process from './Process';

const PH_IMG = { About: '/img/team.webp', 'AI Agents': '/img/work.webp', Contact: '/img/biz.webp', FAQ: '/img/meet.webp', Pricing: '/img/laptop.webp', Work: '/img/hero.webp', Services: '/img/space.webp', Blog: '/img/desk.webp' };
export function PageHero({ crumb, title, accent, lede, children }) {
  return (
    <section className={'band page-hero' + (PH_IMG[crumb] ? ' ph2' : '')}>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
        { '@type': 'ListItem', position: 2, name: crumb, item: SITE.url + '/' + crumb.toLowerCase().replace(/\s+/g, '-') }] }} />
      <div className="wrap ph2-grid"><div>
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / {crumb}</nav>
        <h1 className="rv">{title} {accent && <span className="hl">{accent}</span>}</h1>
        {lede && <p className="lede rv">{lede}</p>}
        {children}
      </div>{PH_IMG[crumb] && <figure className="ph2-img rv"><img src={PH_IMG[crumb]} alt="" width="1200" height="800" /></figure>}</div>
    </section>
  );
}

export function Stats() {
  const ic = {
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    tag: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="7.5" r="1.5" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    bot: <><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 4v4M9 13h.01M15 13h.01" /></>
  };
  const items = [
    ['clock', <RollingNumber key="a" value="3" />, 'days', 'From brief to a live website'],
    ['tag', <RollingNumber key="b" value="15,000" prefix="₹" />, 'fixed price', 'Complete website with deployment'],
    ['globe', <RollingNumber key="c" value="3" suffix="+" />, 'years', 'Freelancing for clients in India, UK and US'],
    ['bot', <RollingNumber key="d" value="24" suffix="/7" />, 'always on', 'AI agents answering your customers']
  ];
  return (
    <section className="band st2-band" aria-label="Highlights">
      <div className="wrap">
        <div className="st2">
          {items.map(([k, num, unit, label], i) => (
            <div key={k} className={'st2-i rv' + (i === 1 ? ' hot' : '')}>
              <span className="st2-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ic[k]}</svg></span>
              <div className="st2-num">{num}<small>{unit}</small></div>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingBlock({ zone = true }) {
  return (
    <section className={'band' + (zone ? ' zone' : '')} id="pricing" aria-labelledby="h-price">
      <div className="wrap">
        <h2 id="h-price" className="rv">₹15,000 for a complete <span className="hl">8-page website</span></h2>
        <p className="rv sub">No hidden charges. Domain and hosting renewals are billed by the provider in your name, so you stay in control.</p>
        <div className="plan rv">
          <div>
            <h3 style={{ fontSize: 26 }}>Business website with deployment</h3>
            <div className="price-tag"><span className="now">₹15,000</span><s>₹25,000</s><span className="off">40% off</span></div>
            <ul className="plan-perks"><li>⚡ Live in 3 days</li><li>🔒 Free SSL &amp; domain setup</li><li>🛠️ 30 days free support</li><li>📈 SEO ready from day one</li></ul>
            <div className="row"><Link className="btn" href="/contact">Book this package</Link><a className="btn ghost" href={'tel:' + SITE.phone}>Call now</a></div>
          </div>
          <ul className="ticks stagger rv">{TICKS.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function AddonsBlock() {
  return (
    <section className="band" aria-labelledby="h-add">
      <div className="wrap">
        <h2 id="h-add" className="rv">4 ways to add <span className="hl">AI</span> to your website</h2>
        <table className="stack rv">
          <thead><tr><th>Add-on</th><th>What you get</th><th className="r">Price</th></tr></thead>
          <tbody>{ADDONS.map(([a, b, c]) => <tr key={a}><td data-l="Add-on">{a}</td><td data-l="What you get">{b}</td><td data-l="Price" className="r">{c}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

export function WorkBlock({ limit, more = false, carousel = false }) {
  return (
    <section className="band" id="work" aria-labelledby="h-work">
      <div className="wrap">
        <h2 id="h-work" className="rv">3+ years building for clients in <span className="hl">India, UK and US</span></h2>
        <p className="rv sub">A few recent projects from many websites, apps and AI agents we have delivered. Open any of them to see the quality you get.</p>
        {carousel ? <WorkCarousel /> : <Showcase limit={limit} />}
        {more && <div className="row see-all"><Link className="btn" href="/work">See all projects →</Link></div>}
      </div>
    </section>
  );
}

export function ProcessBlock() {
  return (
    <section className="band zone" id="process" aria-labelledby="h-proc">
      <div className="wrap">
        <h2 id="h-proc" className="rv">4 steps from first call to <span className="hl">launch in 3 days</span></h2>
        <Process />
      </div>
    </section>
  );
}

export function FaqBlock({ items = FAQ, title = items.length + ' questions people ask before starting', schema = false }) {
  return (
    <section className="band" id="faq" aria-labelledby="h-faq">
      {schema && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />}
      <div className="wrap">
        <h2 id="h-faq" className="rv">{title}</h2>
        <FaqList items={items} />
      </div>
    </section>
  );
}

export function PlanBlock() {
  return (
    <section className="band" id="plan" aria-labelledby="h-plan">
      <div className="wrap plan2">
        <div className="rv">
          <h2 id="h-plan">Rank your 6 goals for <span className="hl">your website</span></h2>
          <p className="sub">Drag the goals into your order, or use the arrows. Your top three are added to your enquiry, so our first call starts with what you need.</p>
        </div>
        <Priorities />
      </div>
    </section>
  );
}

export function ContactBlock() {
  return (
    <section className="band zone" id="contact" aria-labelledby="h-contact">
      <div className="wrap contact">
        <div className="rv">
          <h2 id="h-contact">Tell us about your business</h2>
          <p className="sub">Get a free consultation and a fixed quote within one working day.</p>
          <ul className="facts">
            <li><b>Phone</b><a href={'tel:' + SITE.phone}>Tap to call us</a></li>
            <li><b>Email</b><a href={gmail()} target="_blank" rel="noopener">{SITE.email}</a><CopyButton text={SITE.email} /></li>
            <li><b>WhatsApp</b><a href={wa()} rel="noopener">Chat on WhatsApp</a></li>
            <li><b>Hours</b>Monday to Saturday, 10 am to 7 pm IST</li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function CtaBand() { return null; }
export function OldCtaBand() {
  return (
    <section className="band cta">
      <div className="wrap cta-in rv">
        <div><h2>Get your website live in 3 days</h2><p>Website live in 3 days for ₹15,000. Free consultation, no obligation.</p></div>
        <div className="row"><Link className="btn" href="/contact">Get a free consultation</Link><a className="btn ghost" href={wa('Hi, I want a website for my business')} rel="noopener">WhatsApp us</a></div>
      </div>
    </section>
  );
}
