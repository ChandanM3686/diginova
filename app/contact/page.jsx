import { PageHero } from '@/components/Sections';
export const metadata = {
  title: 'Contact DigiNova: Free Website and AI Chatbot Consultation',
  description: 'Answer 5 quick questions and get a fixed quote for your website, AI chatbot or voice agent on WhatsApp within one working day. Call +91 77108 95141.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact', images: ['/og-image.png'] }
};
export default function Page() {
  return (
    <main id="main">
      <PageHero crumb="Contact" title="Tell us about your project in" accent="30 seconds" lede="Answer a few quick questions below. Your answers come to us on WhatsApp and we reply with a fixed quote within one working day." />
    </main>
  );
}
