export const SITE = {
  name: 'DigiNova',
  /* Paste your IDs here once you have them: Google Tag Manager (GTM-XXXXXXX) and the Search Console HTML-tag verification code. */
  gtm: '',
  gscVerify: '',
  url: 'https://diginova.co.in',
  phone: '+917710895141',
  phoneShow: '+91 77108 95141',
  waNumber: '917710895141',
  email: 'jagrutibawiskar29@gmail.com',
  /* social profiles: fill in to show them in the footer and schema */
  social: { instagram: 'averon_29', linkedin: '', facebook: '', youtube: '' },
  gtm: 'GTM-NC43SDVD',
  updated: '10 December 2026',
  updatedIso: '2026-12-10'
};

/* Every WhatsApp message starts with our link, so WhatsApp shows the site preview card (logo, title) to both sides. */
export const wa = (text) => { const t = text ? (text.startsWith('http') ? text : SITE.url + '/\n\n' + text) : SITE.url + '/\n\nHi, I want to know more about your services.'; return `https://wa.me/${SITE.waNumber}?text=` + encodeURIComponent(t); };

export const SEARCH = [
  { t: 'About DigiNova', u: '/about', d: 'Who we are and how we work' },
  { t: 'Business website, ₹15,000 with deployment', u: '/pricing', d: 'Up to 8 pages, domain connect, SSL, hosting setup, SEO' },
  { t: 'AI chatbot for your website', u: '/ai-agents', d: 'Answers customer questions on site and WhatsApp' },
  { t: 'AI voice agent', u: '/ai-agents', d: 'Answers calls, books appointments, speaks Hindi, Marathi, English' },
  { t: 'AI agents and automation', u: '/ai-agents', d: 'Lead follow up, CRM entry, reports, email replies' },
  { t: 'SEO, AEO and GEO', u: '/services', d: 'Google ranking, answer engines, ChatGPT and AI Overviews visibility' },
  { t: 'Our work: 3+ years, clients in India, UK and US', u: '/work', d: 'Neurova, Neurova People, Data Cleansing, Cegura, AstroVeda (AI voice, chatbots, SaaS)' },
  { t: 'How we work and timeline', u: '/services#process', d: '3 working days from brief to live' },
  { t: 'Frequently asked questions', u: '/faq', d: 'Payment, domain, changes, ownership' },
  { t: 'Contact and free consultation', u: '/contact', d: 'Phone 7710895141, email, WhatsApp' },
  { t: 'Privacy policy', u: '/privacy', d: 'What data we collect and why' },
  { t: 'Terms and conditions', u: '/terms', d: 'Scope, payment, ownership' },
  { t: 'Refund policy', u: '/refund', d: 'Advance, milestones and refunds' },
  { t: 'Cookie policy', u: '/cookies', d: 'Analytics cookies and your choice' }
];

export const FAQ = [
  ['How much does a business website cost?', 'Our business website package is ₹15,000 including deployment, domain connection, SSL and basic SEO. The usual price is ₹25,000. Domain and hosting renewal are paid by you directly to the provider, usually ₹800 to ₹4,000 a year depending on your choice.'],
  ['How long does it take to build the website?', 'Most websites go live in 3 working days after we receive your content, logo and photos. If you do not have content, we can help write it.'],
  ['Can you add an AI chatbot or voice agent to my website?', 'Yes. We build AI chatbots for websites and WhatsApp, and AI voice agents that answer calls and book appointments. These are quoted separately because the cost depends on call or chat volume and the tools you use.'],
  ['Who owns the website after it is built?', 'You do. After the final payment you get full ownership of the domain, content and code, along with all logins.'],
  ['What is the payment structure?', '50% advance to start and 50% before the site goes live. We accept UPI and bank transfer, and share a proper invoice.'],
  ['Will my website rank on Google and show in ChatGPT answers?', 'We set up everything search engines and AI tools need: fast pages, titles, descriptions, schema, sitemap, Search Console and clear question and answer content. Rankings take time and depend on competition, so we do not promise a position, but your site starts on a strong base.'],
  ['What if I want changes later?', 'Two rounds of changes are included during the build, plus 30 days of support after launch. Later updates are billed per task or on a small monthly plan.'],
  ['What do I need to give you to get started?', 'Your logo, a few photos of your work or shop, your services with prices if you want them shown, and contact details. If you do not have written content or a logo, we can help create them.'],
  ['Will my website work on mobile phones?', 'Yes. Every website is designed mobile first and tested on phones, tablets and desktops, because most of your customers will visit from a phone.'],
  ['Do I need to buy a domain and hosting myself?', 'You can, or we can guide you through it. The domain is always registered in your name so you stay in full control. We handle the setup, connection and SSL for you.'],
  ['Do you work with clients outside India?', 'Yes. We have worked with clients in India, the UK and the US for over 3 years. Everything runs smoothly over WhatsApp, email and video calls.'],
  ['Can my website have a WhatsApp button and Google Maps?', 'Yes. Click to call, a WhatsApp chat button, Google Maps location and a contact form are all included in the ₹15,000 package.'],
  ['Which languages does the AI voice agent speak?', 'Our voice agents can speak Hindi, Marathi and English, so your customers can talk in the language they are most comfortable with.'],
  ['Is my website legally ready, with privacy and cookie pages?', 'Yes. We add a privacy policy, terms and conditions, refund policy and cookie banner, so your site is ready from day one.']
];

export const WORK = [
  { n: "Neurova", d: "AI voice and chat agents that answer customer calls, WhatsApp and email 24/7, with a live voice demo.", tags: ["AI voice agent", "Chatbot", "Website"], u: "https://www.neurova.tech/", img: "/work/neurova.webp" },
  { n: "Neurova People", d: "AI workforce platform: voice bot screening, onboarding, HRMS and Indian payroll in one place.", tags: ["SaaS platform", "AI voice", "HR"], u: "https://neurovapeople.com/", img: "/work/neurovapeople.webp" },
  { n: "Data Cleansing Collections", d: "AI debt collections for Indian lenders: multilingual voice calls, WhatsApp and SMS reminders.", tags: ["AI voice agent", "Fintech", "Automation"], u: "https://collection.datacleansing.tech/", img: "/work/datacleansing.webp" },
  { n: "Cegura Tech", d: "Conversational AI and automation company site with omni-channel chatbots and virtual assistants.", tags: ["Corporate website", "Conversational AI"], u: "https://cegura.com/", img: "/work/cegura.webp" },
  { n: "AstroVeda", d: "Free Vedic kundali and birth chart generator with an AI Jyotishi you can ask questions.", tags: ["Web app", "AI chat", "Astrology"], u: "https://www.astroveda.co.in/", img: "/work/astroveda.webp" }
];

export const track = (event, data = {}) => {
  if (typeof window === 'undefined') return;
  let utm = {};
  try { utm = JSON.parse(localStorage.getItem('utm') || '{}'); } catch (e) {}
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data, ...utm });
};

/* Opens Gmail compose in a new tab with our address already in the To field. */
export const gmail = (subject = 'Website enquiry', body = '') => 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(SITE.email) + '&su=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body) : '');
