/* One entry per service page: /services/[slug]. Headline says what we do and where. */
export const AREA = 'Maharashtra';

export const SERVICE_PAGES = [
  {
    slug: 'website-development',
    benefits: ['More calls and WhatsApp enquiries','Found on Google for your service','Looks professional on every phone','Live in 3 working days'],
    offer: { t: 'Free website plan', d: 'Tell us about your business and we send a free page plan and fixed quote the same day.' },
    name: 'Business website development',
    h1: 'Business website development in',
    area: 'Maharashtra and across India',
    title: 'Business Website Development in Maharashtra, ₹15,000 with Deployment',
    desc: 'Custom 8-page business website with domain, SSL, hosting setup and SEO for ₹15,000. Live in 3 working days. Serving Maharashtra and all of India.',
    lede: 'A fast, mobile-first website that tells customers what you do and makes it easy to call or WhatsApp you. ₹15,000 including deployment, live in 3 working days.',
    price: '₹15,000 fixed', time: '3 working days',
    problems: ['No website, so customers pick a competitor they can find on Google', 'An old site that is slow, broken on phones or impossible to update', 'Visitors leave because they cannot find your price, number or location', 'A site that looks good but brings no calls or enquiries'],
    included: ['Up to 8 custom designed pages', 'Mobile and tablet responsive design', 'Domain connection, SSL (HTTPS) and hosting setup', 'WhatsApp, click to call and Google Maps', 'Contact form with spam protection', 'On-page SEO, sitemap, schema and Search Console', 'Google Analytics with call and WhatsApp tracking', 'Privacy, terms, refund and cookie pages', '2 rounds of changes and 30 days support'],
    after: ['You call or WhatsApp us and we talk about your business for 15 to 20 minutes', 'We send a fixed quote and page plan the same day', 'You pay 50% advance and share your logo, photos and text (or we help write it)', 'You see the homepage design first, then the full site, then it goes live'],
    work: ['Cegura Tech', 'AstroVeda', 'Neurova'],
    faq: [
      ['What does the ₹15,000 website include?', 'Up to 8 pages, mobile design, domain connection, SSL, hosting setup, contact form, WhatsApp and call buttons, Google Maps, SEO basics, analytics and legal pages. Domain and hosting renewals are paid by you to the provider.'],
      ['How fast can my website go live?', 'In 3 working days after we receive your logo, photos and content. If you need help writing content it can take a day or two more.'],
      ['Do I need to buy a domain first?', 'No. We can help you buy one in your own name, usually ₹800 to ₹1,200 a year for a .in or .com domain.'],
      ['Can I update the website myself later?', 'Yes, small text and image changes can be done by us at a low per-task cost, or we can set up an easy editor if you plan to change content often.']
    ]
  },
  {
    slug: 'ai-chatbot',
    benefits: ['Replies in seconds, 24/7','More leads captured at night','Less time typing the same answers','Hindi, Marathi and English'],
    offer: { t: 'Free chatbot demo', d: 'Share your FAQs and we build a short demo bot so you can test it before paying.' },
    name: 'AI chatbot development',
    h1: 'AI chatbots for websites and WhatsApp in',
    area: 'Maharashtra and across India',
    title: 'AI Chatbot Development for Website and WhatsApp in Maharashtra',
    desc: 'AI chatbot trained on your services, prices and FAQs. Answers customers on your website and WhatsApp 24/7 and sends hot leads to you.',
    lede: 'A chatbot trained on your own services, prices and FAQs. It answers customers on your website and WhatsApp at any hour, and passes serious enquiries straight to you.',
    price: 'Custom quote', time: '5 to 10 working days',
    problems: ['The same questions on WhatsApp every day: price, timing, location', 'Enquiries at night or on Sunday that nobody answers', 'Leads go cold because replies take hours', 'Staff time lost typing the same answers again and again'],
    included: ['Chatbot trained on your services, prices and FAQs', 'Website chat widget and WhatsApp connection', 'Captures name, number and requirement of each lead', 'Hands over to a human when the question is complex', 'Leads sent to your email, Google Sheet or CRM', 'Hindi, Marathi and English replies', 'Monthly report of chats and leads'],
    after: ['We talk about the questions your customers ask most', 'We collect your price list, FAQs and policies', 'We build and test the bot with real questions from your business', 'We connect it to your website and WhatsApp and watch the first week of chats with you'],
    work: ['Neurova', 'Cegura Tech', 'AstroVeda'],
    faq: [
      ['How much does an AI chatbot cost?', 'It depends on chat volume and where it runs (website, WhatsApp or both). We share a fixed setup price and the expected monthly running cost before we start.'],
      ['Will the chatbot give wrong answers?', 'It only answers from the information you approve. When it is not sure, it collects the customer details and hands over to you.'],
      ['Can it work on WhatsApp?', 'Yes, through the official WhatsApp Business API. We help you set up the number and approval.'],
      ['Does it understand Hindi and Marathi?', 'Yes. It can read and reply in Hindi, Marathi and English, including mixed Hinglish messages.']
    ]
  },
  {
    slug: 'ai-voice-agent',
    benefits: ['Zero missed calls','Appointments booked automatically','Call summaries on WhatsApp','Natural Indian voices'],
    offer: { t: 'Free voice demo call', d: 'Hear a sample AI call for a business like yours before you decide.' },
    name: 'AI voice agent development',
    h1: 'AI voice agents that answer your calls in',
    area: 'Hindi, Marathi and English',
    title: 'AI Voice Agent Development: Answer Calls in Hindi, Marathi, English',
    desc: 'AI voice agent that picks up calls 24/7, answers common questions, books appointments and sends you a call summary. Built for Indian businesses.',
    lede: 'A voice assistant that picks up every call, answers common questions, books appointments and sends you a summary on WhatsApp. No more missed customers.',
    price: 'Custom quote', time: '7 to 14 working days',
    problems: ['Missed calls when you are busy, driving or closed', 'Staff spending hours on the phone answering the same questions', 'Appointments lost because nobody picked up', 'No record of what callers asked for'],
    included: ['Natural voice in Hindi, Marathi and English', 'Answers common questions from your information', 'Books appointments into your calendar', 'Transfers urgent calls to you', 'Call summary sent to WhatsApp or email', 'Call recordings and transcripts', 'Outbound reminder and follow-up calls (optional)'],
    after: ['We list the calls you get and what callers usually want', 'We write the call script and choose the voice with you', 'We test it with real call scenarios until you are happy', 'We connect it to your number and review the first calls together'],
    work: ['Neurova', 'Data Cleansing Collections', 'Neurova People'],
    faq: [
      ['Does the AI voice sound robotic?', 'No. We use natural voices in Hindi, Marathi and English. You hear and approve the voice before it goes live.'],
      ['Can I keep my existing phone number?', 'Usually yes. Calls can be forwarded to the AI when you are busy or after hours, or it can answer every call.'],
      ['What happens if the caller wants a human?', 'The agent transfers the call to you or a team member, or takes a message and sends it to you instantly.'],
      ['How is the voice agent priced?', 'A one-time setup fee plus a per-minute running cost based on your call volume. You get a clear estimate before we start.']
    ]
  },
  {
    slug: 'ai-automation',
    benefits: ['Hours saved every week','No lead forgotten','Clear daily reports','Works with tools you already use'],
    offer: { t: 'Free automation idea', d: 'Tell us one repeat task and we show how it can run on its own, free.' },
    name: 'AI agents and automation',
    h1: 'AI agents and business automation in',
    area: 'Maharashtra and across India',
    title: 'AI Agents and Business Automation for Small Businesses',
    desc: 'AI agents that follow up with leads, update Google Sheets or CRM, draft email replies and send daily reports, so repeat work runs on its own.',
    lede: 'Agents that follow up with leads, update your sheet or CRM, draft replies and send daily reports, so the repeat work in your business runs on its own.',
    price: 'Custom quote', time: '5 to 15 working days',
    problems: ['Leads forgotten because nobody followed up', 'Hours spent copying data between WhatsApp, email and sheets', 'No clear daily picture of leads, calls and sales', 'Owner doing admin work instead of growing the business'],
    included: ['Automatic follow-up with new leads on WhatsApp or email', 'Google Sheets, CRM and calendar updates', 'Drafted email and WhatsApp replies for you to approve', 'Daily or weekly report of leads, calls and sales', 'Connects website forms, chatbot and voice agent', 'Clear documentation of every workflow'],
    after: ['We map one repeat task you want off your plate', 'We show you the workflow before building it', 'We build, test and run it alongside you for a week', 'We add the next workflow once the first one saves you time'],
    work: ['Data Cleansing Collections', 'Neurova People', 'Neurova'],
    faq: [
      ['What kind of tasks can be automated?', 'Lead follow-up, data entry into sheets or CRM, reminders, report generation, email sorting and drafting replies are the most common.'],
      ['Do I need to change the tools I use?', 'No. We connect the tools you already use, like WhatsApp, Gmail, Google Sheets and popular CRMs.'],
      ['Is my business data safe?', 'Workflows run on accounts you own, and we only give the automation the access it needs.'],
      ['How do you price automation?', 'Per workflow, with a fixed build price. Running costs for AI or tools are shown upfront.']
    ]
  },
  {
    slug: 'seo',
    benefits: ['More traffic from Google','Better quality leads','Visible in AI answers','Steady business growth'],
    offer: { t: 'Free SEO and AI search audit', d: 'We check your website, Google listing and AI visibility and send a short fix list, free.' },
    name: 'SEO, AEO and GEO',
    h1: 'SEO and AI search optimisation in',
    area: 'Maharashtra and across India',
    title: 'SEO, AEO and GEO Services: Rank on Google and AI Answers',
    desc: 'Technical SEO, schema, content and AI search setup so your business shows on Google, AI Overviews, ChatGPT and Perplexity.',
    lede: 'Clean structure, schema markup and clear answers so customers find you on Google, in AI Overviews and in tools like ChatGPT and Perplexity.',
    price: 'Custom quote', time: 'Setup in 5 to 7 working days',
    problems: ['Your business does not appear when people search your service and city', 'Competitors show up in Google Maps and AI answers, you do not', 'Website has no titles, descriptions or schema', 'Traffic but no calls because pages do not answer real questions'],
    included: ['Keyword and competitor review for your service and area', 'Page titles, descriptions, headings and schema', 'Google Search Console and Bing setup', 'Google Business Profile check', 'FAQ content written for AI answers', 'llms.txt and AI crawler access', 'Speed and mobile fixes', 'Monthly ranking and traffic report (optional)'],
    after: ['We audit your current website and Google presence for free', 'We share a short list of the fixes that matter most', 'We make the fixes and set up tracking', 'We report what changed and what to do next'],
    work: ['AstroVeda', 'Neurova People', 'Cegura Tech'],
    faq: [
      ['How long does SEO take to show results?', 'Technical fixes take effect in weeks; ranking for competitive terms usually takes 3 to 6 months. We do not promise a position, but we show progress every month.'],
      ['What are AEO and GEO?', 'Answer engine and generative engine optimisation: making your content clear enough that Google AI Overviews, ChatGPT and Perplexity can quote it.'],
      ['Can you do SEO for a website you did not build?', 'Yes. We start with a free audit of your existing site and tell you honestly what needs fixing.'],
      ['Do you do local SEO for Google Maps?', 'Yes. We check and improve your Google Business Profile, local pages and reviews strategy.']
    ]
  },
  {
    slug: 'deployment-and-care',
    benefits: ['Secure HTTPS from day one','Fast, reliable hosting','Legal pages ready','Everything in your name'],
    offer: { t: 'Free website health check', d: 'We check your site speed, security and SSL and tell you what to fix, free.' },
    name: 'Website deployment and care',
    h1: 'Website hosting, deployment and care in',
    area: 'Maharashtra and across India',
    title: 'Website Deployment, Hosting Setup, SSL and Maintenance',
    desc: 'Domain connection, SSL, hosting setup, backups, security headers and legal pages so your website is safe and ready on day one.',
    lede: 'Domain connection, SSL, hosting setup, backups and legal pages, so your website is fast, safe and legally ready from day one.',
    price: 'Included with website, or on request', time: '1 to 2 working days',
    problems: ['Website shows "Not secure" in the browser', 'Domain or hosting bought but nobody knows how to connect them', 'Site goes down and nobody notices', 'Missing privacy policy and cookie notice'],
    included: ['Domain connection and free SSL (HTTPS)', 'Hosting setup with security headers', 'www and non-www redirects', 'Privacy, terms, refund and cookie pages', 'Uptime check and backups', 'All logins handed over in your name', '30 days of support after launch'],
    after: ['You share your domain and hosting details, or we help you buy them in your name', 'We set up hosting, SSL and redirects', 'We test speed, security and every page', 'We hand over all logins and a short guide'],
    work: ['Cegura Tech', 'Neurova', 'AstroVeda'],
    faq: [
      ['Is hosting included in the price?', 'Setup is included. Hosting and domain renewals are paid by you directly to the provider so they stay in your name.'],
      ['Can you move my existing website to new hosting?', 'Yes. We migrate it, connect the domain and switch on HTTPS with no downtime in most cases.'],
      ['What support do I get after launch?', '30 days of free support for bugs and small fixes. After that, per-task or a small monthly plan.']
    ]
  }
];

export const findService = (slug) => SERVICE_PAGES.find((s) => s.slug === slug);
