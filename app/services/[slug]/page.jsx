import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import Showcase from '@/components/Showcase';
import { ProcessBlock, Stats, FaqBlock } from '@/components/Sections';
import { SERVICE_PAGES, findService } from '@/lib/services';
import { SITE, WORK, wa } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return SERVICE_PAGES.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }) {
  const s = findService((await params).slug); if (!s) return {};
  return { title: s.title, description: s.desc, alternates: { canonical: '/services/' + s.slug }, openGraph: { title: s.title, description: s.desc, url: '/services/' + s.slug } };
}

const IMG = { 'website-development': '/img/laptop.webp', 'ai-chatbot': '/img/work.webp', 'ai-voice-agent': '/img/biz.webp', 'ai-automation': '/img/team.webp', seo: '/img/hero.webp', 'deployment-and-care': '/img/space.webp' };
export default async function Page({ params }) {
  const s = findService((await params).slug); if (!s) notFound();
  const work = WORK.filter((w) => s.work.includes(w.n));
  const url = SITE.url + '/services/' + s.slug;
  return (
    <main id="main">
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
        { '@type': 'Service', name: s.name, description: s.desc, url, provider: { '@id': SITE.url + '/#org' }, areaServed: ['IN', 'GB', 'US'], serviceType: s.name },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: SITE.url + '/services' },
          { '@type': 'ListItem', position: 3, name: s.name, item: url }] }] }} />

      {/* Hero: what we do and where */}
      <section className="band page-hero svc-hero ph2">
        <div className="wrap ph2-grid"><div>
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / {s.name}</nav>
          <h1 className="rv">{s.h1} <span className="hl">{s.area}</span></h1>
          <p className="lede rv">{s.lede}</p>
          <div className="svc-meta rv"><span><b>Price</b>{s.price}</span><span><b>Timeline</b>{s.time}</span><span><b>Experience</b>3+ years, India, UK, US</span></div>
          <div className="row rv"><a className="btn" href="#contact">Get a free estimate</a><a className="btn ghost" href={'tel:' + SITE.phone}>Call {SITE.phoneShow}</a><a className="btn ghost" href={wa('Hi, I am interested in ' + s.name)} rel="noopener">WhatsApp</a></div>
        </div><figure className="ph2-img rv"><img src={IMG[s.slug] || '/img/team.webp'} alt={s.name} width="1200" height="800" /></figure></div>
      </section>

      {/* Key benefits */}
      <section className="band tight" aria-label="Key benefits">
        <div className="wrap"><ul className="benefits">{s.benefits.map((b) => <li key={b}>{b}</li>)}</ul></div>
      </section>

      {/* Featured clients */}
      <section className="band tight clients" aria-label="Featured clients">
        <div className="wrap"><p className="clients-l">Trusted by businesses in India, the UK and the US, including</p>
          <ul className="clients-row">{WORK.map((w) => <li key={w.n}>{w.n}</li>)}</ul></div>
      </section>

      {/* Service overview: problems, included, what happens after you call */}
      <section className="band" aria-labelledby="h-ov">
        <div className="wrap">
          <h2 id="h-ov" className="rv">What our <span className="hl">{s.name.toLowerCase()}</span> service covers</h2>
          <div className="svc-ov">
            <div className="rv"><h3>The problem</h3><ul className="ticks x">{s.problems.map((p) => <li key={p}>{p}</li>)}</ul></div>
            <div className="rv"><h3>Our solution: what is included</h3><ul className="ticks">{s.included.map((p) => <li key={p}>{p}</li>)}</ul></div>
          </div>
          <div className="rv svc-after"><h3>What happens after you contact us</h3>
            <ol>{s.after.map((p) => <li key={p}>{p}</li>)}</ol></div>
        </div>
      </section>

      {/* Selected work */}
      <section className="band zone" aria-labelledby="h-sw">
        <div className="wrap">
          <h2 id="h-sw" className="rv">Selected work</h2>
          <p className="sub rv">Recent projects related to this service. Open them on your phone and judge for yourself.</p>
          <Showcase items={work} />
          <div className="row" style={{ marginTop: 22 }}><Link className="btn ghost" href="/work">See more work</Link></div>
        </div>
      </section>

      <ProcessBlock />

      {/* Team introduction */}
      <section className="band" aria-labelledby="h-team">
        <div className="wrap team">
          <div className="rv"><h2 id="h-team">You work directly with <span className="hl">the builder</span></h2>
            <p className="sub">DigiNova is a small studio in Maharashtra. For over 3 years we have freelanced on websites, web apps and AI agents for clients in India, the UK and the US. No sales layer: the person you talk to is the person building your project.</p>
            <Link className="btn ghost" href="/about">About us</Link></div>
          <ul className="plain stagger rv">
            <li><h3>3+ years</h3><p>of freelance client work</p></li>
            <li><h3>India, UK, US</h3><p>clients across time zones</p></li>
            <li><h3>1 day</h3><p>reply with a fixed quote</p></li>
          </ul>
        </div>
      </section>

      {/* More proof */}
      <Stats />

      {/* Intent offer */}
      <section className="band tight" aria-labelledby="h-offer">
        <div className="wrap offer rv">
          <div><h2 id="h-offer">{s.offer.t}</h2><p className="sub">{s.offer.d}</p></div>
          <a className="btn" href="#contact">Get it free &#8594;</a>
        </div>
      </section>

      <FaqBlock items={s.faq} title={'Questions about ' + s.name.toLowerCase()} schema />

      {/* Human support */}
      <section className="band tight" aria-labelledby="h-help">
        <div className="wrap help rv">
          <div><h2 id="h-help">Talk to a real person</h2><p className="sub">No bots on this line. Call or WhatsApp Monday to Saturday, 10 am to 7 pm IST.</p></div>
          <div className="row"><a className="btn" href={'tel:' + SITE.phone}>Call {SITE.phoneShow}</a><a className="btn ghost" href={wa('Hi, I have a question about ' + s.name)} rel="noopener">WhatsApp</a></div>
        </div>
      </section>

      {/* Related services */}
      <section className="band tight" aria-labelledby="h-rel">
        <div className="wrap"><h2 id="h-rel" className="rv" style={{ fontSize: 24 }}>Other services</h2>
          <div className="row">{SERVICE_PAGES.filter((o) => o.slug !== s.slug).map((o) => <Link key={o.slug} className="btn ghost" href={'/services/' + o.slug}>{o.name}</Link>)}</div></div>
      </section>
    </main>
  );
}
