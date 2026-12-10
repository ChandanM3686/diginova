import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import ServiceTabs from '@/components/ServiceTabs';
import { Stats, WorkBlock, ProcessBlock, FaqBlock, CtaBand, PricingBlock } from '@/components/Sections';
import { SERVICES, SCHEMA } from '@/lib/content';
import HeroVisual from '@/components/HeroVisual';
import { FAQ, wa } from '@/lib/site';

export default function Home() {
  return (
    <main id="main">
      <JsonLd data={SCHEMA} />
      <section className="band hero-band" aria-labelledby="h1">
        <div className="wrap hero">
          <div className="rv">
            <h1 id="h1"><span className="hero-glow">Your business website</span>, live in <span className="hl">3 days for ₹15,000</span></h1>
            <p className="lede">We design, build and deploy an 8-page website with domain, SSL and SEO, then add AI chatbots that answer questions and voice agents that pick up your calls.</p>
            <div className="price-tag" aria-label="Offer price"><span className="now">₹15,000</span><s>₹25,000</s><span className="off">Save ₹10,000</span></div>
            <div className="row">
              <Link className="btn" href="/contact">Get your website</Link>
              <a className="btn ghost" href={wa('Hi, I want a website for my business')} rel="noopener">Chat on WhatsApp</a>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>
      <Stats />
      <section className="band" id="services" aria-labelledby="h-serv">
        <div className="wrap">
          <h2 id="h-serv" className="rv">6 services, <span className="hl">one team</span></h2>
          <p className="rv sub">One team for your website, search visibility and AI tools, so everything works together.</p>
          <ServiceTabs items={SERVICES} />
        </div>
      </section>
      <PricingBlock />
      <WorkBlock carousel more />
      <ProcessBlock />
      <FaqBlock items={FAQ.slice(0, 5)} />
      <CtaBand />
    </main>
  );
}
