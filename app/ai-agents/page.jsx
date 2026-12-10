import Link from 'next/link';
import { PageHero, AddonsBlock, CtaBand, FaqBlock } from '@/components/Sections';

export const metadata = {
  title: 'AI Chatbot and AI Voice Agent Development Company in India',
  description: 'AI chatbots for website and WhatsApp, AI voice agents that answer calls in Hindi, Marathi and English, and AI automation for leads, CRM and reports.',
  alternates: { canonical: '/ai-agents' },
  openGraph: { url: '/ai-agents', images: ['/og-image.png'] }
};

const AGENTS = [
  { t: 'AI chatbot', img: '/work/cegura.webp', h: 200, d: 'Sits on your website and WhatsApp, answers questions about services, prices and timings, and collects the name and number of interested visitors.',
    use: ['Clinics: timings, doctors, fees', 'Coaching: courses, batches, fees', 'Real estate: projects, site visits', 'Shops: stock, delivery, offers'] },
  { t: 'AI voice agent', img: '/work/neurova.webp', h: 262, d: 'Answers your business number like a trained receptionist, books appointments, and sends you a summary of every call on WhatsApp.',
    use: ['Answers calls after hours', 'Books and reschedules appointments', 'Qualifies leads before you call back', 'Hindi, Marathi and English'] },
  { t: 'AI agents and automation', img: '/work/datacleansing.webp', h: 170, d: 'Small AI workers that run repeat tasks: follow ups, data entry, replies and reports, connected to the tools you already use.',
    use: ['Follow up with every new lead', 'Update Google Sheets or CRM', 'Draft email and WhatsApp replies', 'Daily lead and call report'] }
];
const AFAQ = [
  ['Will the AI give wrong answers to my customers?', 'We train it only on your approved information and set it to hand over to you when it is unsure. You review its answers before launch.'],
  ['Which languages do the agents speak?', 'Hindi, Marathi and English are standard. Other Indian languages can be added.'],
  ['What does it cost to run?', 'Besides the one time setup, AI services charge by usage (chat messages or call minutes). We estimate this for your volume before you start.']
];

export default function Page() {
  return (
    <main id="main">
      <PageHero crumb="AI Agents" title="3 AI agents that answer, book and" accent="follow up 24/7" lede="Chatbots, voice agents and automations built for Indian businesses. They work 24/7 and hand over to you when a human is needed." />
      <section className="band tight" aria-label="AI solutions">
        <div className="wrap agents stagger rv">
          {AGENTS.map((a) => (
            <article key={a.t} className="agent rv" style={{ '--h': a.h }}>
              <figure className="agent-shot"><img src={a.img} alt={a.t + ' we built'} width="960" height="507" loading="lazy" /></figure>
              <div className="agent-top"><h2>{a.t}</h2><p>{a.d}</p></div>
              <ul>{a.use.map((u) => <li key={u}>{u}</li>)}</ul>
              <Link className="btn ghost" href="/contact">Get a quote</Link>
            </article>
          ))}
        </div>
      </section>
      <AddonsBlock />
      <FaqBlock items={AFAQ} title="AI questions, answered" schema />
      <CtaBand />
    </main>
  );
}
