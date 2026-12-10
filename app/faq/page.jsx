import { PageHero, FaqBlock, CtaBand } from '@/components/Sections';
import { FAQ } from '@/lib/site';
export const metadata = {
  title: 'Website Development FAQ: Cost, Timeline, SEO and AI Chatbots',
  description: 'Answers about website cost, timeline, payment, ownership, SEO and AI chatbots and voice agents from DigiNova.',
  alternates: { canonical: '/faq' },
  openGraph: { url: '/faq', images: ['/og-image.png'] }
};
export default function Page() {
  return (
    <main id="main">
      <PageHero crumb="FAQ" title={FAQ.length + ' answers before you'} accent="start" lede="Cannot find your question? Tap Call or WhatsApp and we will reply fast." />
      <FaqBlock title="Frequently asked questions" schema />
      <CtaBand />
    </main>
  );
}
