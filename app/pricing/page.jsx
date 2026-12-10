import { PageHero, PricingBlock, AddonsBlock, FaqBlock, CtaBand } from '@/components/Sections';
import { FAQ } from '@/lib/site';
export const metadata = {
  title: 'Website Design Cost in India: ₹15,000 Business Website with Deployment',
  description: 'Business website for ₹15,000 (was ₹25,000): up to 8 pages, domain, SSL, hosting setup, SEO, analytics and legal pages. AI add-ons quoted on request.',
  alternates: { canonical: '/pricing' },
  openGraph: { url: '/pricing', images: ['/og-image.png'] }
};
export default function Page() {
  return (
    <main id="main">
      <PageHero crumb="Pricing" title="One package: ₹15,000," accent="8 pages, live in 3 days" lede="One complete package for your website, plus AI add-ons when you are ready." />
      <PricingBlock zone={false} />
      <AddonsBlock />
      <FaqBlock items={[FAQ[0], FAQ[4], FAQ[3], FAQ[6]]} title="Pricing questions" schema />
      <CtaBand />
    </main>
  );
}
