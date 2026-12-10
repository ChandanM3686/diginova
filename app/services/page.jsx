import ServiceCards from '@/components/ServiceCards';
import { PageHero, ProcessBlock, CtaBand } from '@/components/Sections';
import JsonLd from '@/components/JsonLd';
import { SERVICES } from '@/lib/content';
import { SITE } from '@/lib/site';

export const metadata = {
  title: 'Website Development, SEO and AI Chatbot Services in India',
  description: 'Business websites, SEO, AEO and GEO, AI chatbots, AI voice agents, automation and website redesign for Indian businesses. See what each service includes.',
  alternates: { canonical: '/services' },
  openGraph: { url: '/services', images: ['/og-image.png'] }
};

export default function Page() {
  return (
    <main id="main">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: s.t, description: s.d, provider: { '@id': SITE.url + '/#org' }, areaServed: 'IN' } })) }} />
      <PageHero crumb="Services" title="6 services to get your business" accent="found and booked" lede="Tap any service to see exactly what is included. Every project comes with mobile design, SEO basics and 30 days support." />
      <section className="band tight" aria-label="Service details"><div className="wrap"><ServiceCards items={SERVICES} /></div></section>
      <ProcessBlock />
      <CtaBand />
    </main>
  );
}
