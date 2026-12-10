import { PageHero, ProcessBlock, CtaBand } from '@/components/Sections';
export const metadata = {
  title: 'About DigiNova: Website Design and AI Company in Maharashtra, India',
  description: 'DigiNova is a web design and AI studio in Maharashtra, India, building websites, chatbots and voice agents for small and growing businesses.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about', images: ['/og-image.png'] }
};
const VALUES = [
  ['Clear prices', 'You know the full cost before we start. No surprise invoices.'],
  ['You own everything', 'Domain, code, content and logins are yours after the final payment.'],
  ['Built for phones', 'Most of your customers visit on mobile, so we design for it first.'],
  ['Honest about AI', 'We tell you where AI helps and where a human is still better.']
];
export default function Page() {
  return (
    <main id="main">
      <PageHero crumb="About" title="A small studio that builds" accent="like a partner" lede="DigiNova is a web design and AI studio based in Maharashtra. We work directly with business owners, so you talk to the person building your website." />
      <section className="band tight" aria-labelledby="h-val">
        <div className="wrap">
          <h2 id="h-val" className="rv">4 promises we <span className="hl">keep</span></h2>
          <ul className="plain stagger rv">{VALUES.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div>
      </section>
      <ProcessBlock />
      <CtaBand />
    </main>
  );
}
