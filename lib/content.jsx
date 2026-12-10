import { SITE, FAQ } from '@/lib/site';


export const SERVICES = [
  { t: "Business websites", d: "Fast, mobile friendly sites for service businesses, clinics, coaches and startups. Contact forms, WhatsApp, Google Maps and analytics included.", icon: <><rect x="4" y="8" width="36" height="26" rx="3" /><path d="M4 15h36M16 40h12M22 34v6" /></>, hue: 226, href: "/services/website-development", img: "/img/laptop.webp", more: ["Up to 8 custom designed pages","WhatsApp, call and Google Maps buttons","Contact form with spam protection","Speed optimised, under 2 second load"] },
  { t: "AI chatbots", d: "A chatbot trained on your services, prices and FAQs. It answers visitors on your website or WhatsApp at any hour and passes hot leads to you.", icon: <><path d="M6 10h32v20H18l-8 7v-7H6z" /><path d="M14 18h16M14 24h10" /></>, hue: 200, href: "/services/ai-chatbot", img: "/img/work.webp", more: ["Trained on your services, prices and FAQs","Website widget and WhatsApp","Captures name and number of hot leads","Hands over to a human when needed"] },
  { t: "AI voice agents", d: "A voice assistant that picks up calls, answers common questions, books appointments and sends you a summary. Works in Hindi, Marathi and English.", icon: <><rect x="16" y="4" width="12" height="22" rx="6" /><path d="M9 20a13 13 0 0 0 26 0M22 33v7" /></>, hue: 262, href: "/services/ai-voice-agent", img: "/img/biz.webp", more: ["Answers calls 24/7, no missed customers","Books appointments into your calendar","Hindi, Marathi and English voices","Call summary sent to WhatsApp or email"] },
  { t: "AI agents and automation", d: "Agents that follow up with leads, update your sheet or CRM, draft email replies and send daily reports, so repeat work runs on its own.", icon: <><circle cx="10" cy="22" r="5" /><circle cx="34" cy="10" r="5" /><circle cx="34" cy="34" r="5" /><path d="m15 20 14-8M15 24l14 8" /></>, hue: 170, href: "/services/ai-automation", img: "/img/team.webp", more: ["Auto follow up with new leads","Updates Google Sheets or your CRM","Drafts email and WhatsApp replies","Daily report of leads and calls"] },
  { t: "SEO, AEO and GEO", d: "Clean structure, schema markup and clear answers so you show up on Google, in AI Overviews and in tools like ChatGPT and Perplexity.", icon: <><circle cx="19" cy="19" r="12" /><path d="m28 28 11 11M13 21l4 4 8-9" /></>, hue: 30, href: "/services/seo", img: "/img/hero.webp", more: ["Titles, descriptions, schema and sitemap","Google Search Console and Bing setup","FAQ content written for AI answers","llms.txt and AI crawler access"] },
  { t: "Deployment and care", d: "Hosting setup, domain connection, SSL, backups and a privacy policy, terms and cookie banner, so your site is safe and legally ready on day one.", icon: <><path d="M22 4 6 10v11c0 9 7 16 16 19 9-3 16-10 16-19V10z" /><path d="m15 22 5 5 9-10" /></>, hue: 140, href: "/services/deployment-and-care", img: "/img/space.webp", more: ["Domain connection and free SSL","Hosting setup with security headers","Privacy, terms, refund and cookie pages","30 days of support after launch"] },
];
export const TICKS = ['Up to 8 pages, custom design', 'Mobile and tablet responsive', 'Domain connection and SSL (HTTPS)', 'Hosting setup and deployment', 'Contact form with spam protection', 'WhatsApp and click to call', 'Google Maps and Search Console', 'Google Analytics and event tracking', 'On-page SEO, sitemap, schema', 'Privacy, terms, refund and cookie pages', 'Speed optimised, compressed images', '2 rounds of changes, 30 days support'];
export const ADDONS = [
  ['AI chatbot', 'Trained on your business, on website or WhatsApp, lead capture to email or sheet', 'Custom quote'],
  ['AI voice agent', 'Answers calls, books appointments, call summaries, Hindi, Marathi, English', 'Custom quote'],
  ['AI agents and automation', 'Lead follow up, CRM and sheet updates, email drafts, reports', 'Custom quote'],
  ['Extra pages', 'Service, location or blog pages beyond the first 8', 'On request']
];
export const STEPS = [
  ['Day 0', 'Free consultation', 'We understand your business, customers and goals on a call or WhatsApp, and share a fixed plan.'],
  ['Day 1', 'Design', 'You see the homepage design first. We refine it with you before building the rest.'],
  ['Day 2', 'Build and content', 'All pages, forms, SEO, analytics and legal pages are built and tested on mobile and desktop.'],
  ['Day 3', 'Launch', 'We connect your domain, switch on HTTPS, submit the sitemap to Google and hand over every login.']
];

const ORG = SITE.url + '/#org';
export const SCHEMA = {
  '@context': 'https://schema.org', '@graph': [
    { '@type': 'ProfessionalService', '@id': ORG, name: SITE.name, url: SITE.url + '/', logo: SITE.url + '/logo.png', image: SITE.url + '/og-image.png',
      description: 'Website development, AI chatbots, AI voice agents and automation for small and growing businesses in India.',
      telephone: '+91-7710895141', sameAs: ['https://www.instagram.com/averon_29'], email: SITE.email, priceRange: '₹15,000+', areaServed: [{ '@type': 'Country', name: 'India' }, { '@type': 'Country', name: 'United Kingdom' }, { '@type': 'Country', name: 'United States' }], foundingDate: '2023',
      address: { '@type': 'PostalAddress', addressRegion: 'Maharashtra', addressCountry: 'IN' },
      knowsAbout: ['Website development', 'SEO', 'Answer engine optimization', 'Generative engine optimization', 'AI chatbots', 'AI voice agents', 'Business automation'],
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Services', itemListElement: [
        { '@type': 'Offer', name: 'Business website with deployment', price: '15000', priceCurrency: 'INR', itemOffered: { '@type': 'Service', name: 'Business website development', description: TICKS.join(', ') } },
        ...['AI chatbot development', 'AI voice agent development', 'AI agents and workflow automation'].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }))] } },
    { '@type': 'WebSite', '@id': SITE.url + '/#site', url: SITE.url + '/', name: SITE.name, publisher: { '@id': ORG }, inLanguage: 'en-IN' },
    { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ]
};

export function HeroArt() {
  const bars = [[30, 122, 10], [40, 116, 22], [50, 110, 34], [60, 118, 18], [70, 112, 30], [80, 120, 14], [90, 114, 26], [100, 121, 12], [110, 116, 22]];
  return (
    <div className="hero-art rv" aria-hidden="true">
      <svg viewBox="0 0 520 420" role="presentation">
        <defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1240e0" stopOpacity=".18" /><stop offset="1" stopColor="#1240e0" stopOpacity="0" /></linearGradient></defs>
        <rect x="18" y="30" width="400" height="300" rx="14" fill="#0a0d18" opacity=".08" transform="translate(8 10)" />
        <rect x="18" y="30" width="400" height="300" rx="14" fill="#fff" stroke="#c9d3f5" />
        <rect x="18" y="30" width="400" height="38" rx="14" fill="#1240e0" /><rect x="18" y="54" width="400" height="14" fill="#1240e0" />
        <circle cx="40" cy="49" r="5" fill="#fff" opacity=".7" /><circle cx="58" cy="49" r="5" fill="#fff" opacity=".5" /><circle cx="76" cy="49" r="5" fill="#fff" opacity=".35" />
        <rect x="100" y="41" width="200" height="16" rx="8" fill="#fff" opacity=".22" />
        <rect x="44" y="92" width="190" height="20" rx="4" fill="#0d1020" /><rect x="44" y="120" width="150" height="20" rx="4" fill="#0d1020" />
        <rect x="44" y="154" width="200" height="9" rx="4" fill="#a9b0c8" /><rect x="44" y="170" width="170" height="9" rx="4" fill="#a9b0c8" />
        <rect x="44" y="196" width="96" height="30" rx="6" fill="#1240e0" /><rect x="150" y="196" width="80" height="30" rx="6" fill="none" stroke="#1240e0" strokeWidth="2" />
        <rect x="262" y="88" width="130" height="140" rx="10" fill="#eef2ff" />
        <path d="M262 200 L300 160 L330 185 L360 140 L392 170 L392 228 L262 228 Z" fill="url(#sh)" />
        <path className="line-draw" d="M262 200 L300 160 L330 185 L360 140 L392 170" fill="none" stroke="#1240e0" strokeWidth="3" />
        {[44, 164, 284].map((x) => <rect key={x} x={x} y="252" width="110" height="56" rx="8" fill="#eef2ff" />)}
        <g transform="translate(300 214)">
          <rect width="200" height="168" rx="14" fill="#0a0d18" opacity=".12" transform="translate(6 8)" />
          <rect width="200" height="168" rx="14" fill="#fff" stroke="#c9d3f5" />
          <g className="bub"><rect x="14" y="14" width="128" height="34" rx="10" fill="#eef2ff" /><rect x="24" y="25" width="96" height="6" rx="3" fill="#4a5068" /><rect x="24" y="35" width="60" height="6" rx="3" fill="#4a5068" /></g>
          <g className="bub b2"><rect x="62" y="58" width="124" height="34" rx="10" fill="#1240e0" /><rect x="74" y="69" width="96" height="6" rx="3" fill="#fff" /><rect x="74" y="79" width="70" height="6" rx="3" fill="#fff" opacity=".7" /></g>
          <g className="bub b3">
            <rect x="14" y="102" width="172" height="50" rx="10" fill="#0d1020" />
            <g className="wave" fill="#7f9bff">{bars.map(([x, y, h]) => <rect key={x} x={x} y={y} width="4" height={h} rx="2" />)}</g>
            <circle cx="160" cy="127" r="14" fill="#1240e0" /><path d="M156 120h8v9a4 4 0 0 1-8 0z" fill="#fff" />
          </g>
        </g>
      </svg>
    </div>
  );
}

