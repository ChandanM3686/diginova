import Link from 'next/link';
import Logo from './Logo';
import { SITE, wa, gmail } from '@/lib/site';
const COLS = [
  ['Services', [['/services/website-development', 'Business websites'], ['/services/ai-chatbot', 'AI chatbots'], ['/services/ai-voice-agent', 'AI voice agents'], ['/services/ai-automation', 'AI automation'], ['/services/seo', 'SEO, AEO, GEO'], ['/pricing', 'Pricing']]],
  ['Company', [['/work', 'Our work'], ['/about', 'About'], ['/blog', 'Blog'], ['/faq', 'FAQ'], ['/contact', 'Contact']]],
  ['Legal', [['/privacy', 'Privacy policy'], ['/terms', 'Terms and conditions'], ['/refund', 'Refund policy'], ['/cookies', 'Cookie policy'], ['/disclaimer', 'Disclaimer'], ['/site-map', 'Site map']]]
];
export default function Footer() {
  return (
    <footer className="ftr ft2">
      <div className="band ft2-top">
        <div className="wrap">
          <div className="ft2-cta">
            <div className="ft2-cta-t">
              <span className="ft2-kicker"><i /> Taking new projects this month</span>
              <h2>Have a project in mind? <span>Let us build it in 3 days.</span></h2>
              <p>Fixed price from ₹15,000. Free consultation, no obligation.</p>
              <div className="row"><Link className="btn" href="/contact">Start your project <span aria-hidden="true">&rarr;</span></Link><a className="btn ghost" href={wa()} rel="noopener">WhatsApp us</a></div>
            </div>
            <figure className="ft2-cta-img"><img src="/img/work.webp" alt="" width="1200" height="800" loading="lazy" /></figure>
          </div>
        </div>
      </div>
      <div className="band ftr-main">
        <div className="wrap">
          <div className="cols">
            <div className="ftr-brand"><Logo /><p>Websites, AI chatbots, voice agents and automation. 3+ years freelancing for clients in India, the UK and the US.</p>
              <ul className="ftr-contact"><li><a href={'tel:' + SITE.phone}>{SITE.phoneShow}</a></li><li><a href={gmail()} target="_blank" rel="noopener">{SITE.email}</a></li><li>Maharashtra, India</li></ul>
              <ul className="ftr-social" aria-label="Social links">
                <li><a href={wa()} rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.1-1.2z"/></svg></a></li>
                <li><a href={gmail()} target="_blank" rel="noopener" aria-label="Email"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a></li>
                <li><a href={'tel:' + SITE.phone} aria-label="Call"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></a></li>
                {SITE.social.instagram && <li><a href={'https://www.instagram.com/' + SITE.social.instagram + '/'} rel="noopener" target="_blank" aria-label="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a></li>}
                {SITE.social.linkedin && <li><a href={SITE.social.linkedin} rel="noopener" target="_blank" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4 4h4v4H4zM4 10h4v10H4zM10 10h4v1.6c.6-1 1.8-1.8 3.5-1.8 3 0 3.5 2 3.5 4.6V20h-4v-4.8c0-1.2 0-2.6-1.6-2.6S14 13.8 14 15.1V20h-4z"/></svg></a></li>}
              </ul></div>
            {COLS.map(([h, ls]) => <div key={h}><h3>{h}</h3><ul>{ls.map(([u, t]) => <li key={t}><Link href={u}>{t}</Link></li>)}{h === 'Legal' && <li><a href="#" data-cookie-settings>Cookie settings</a></li>}</ul></div>)}
          </div>
          <div className="ft2-word" aria-hidden="true">DigiNova</div>
          <div className="base"><span>&copy; {new Date().getFullYear()} DigiNova. All rights reserved.</span><span>Made in India with care</span></div>
        </div>
      </div>
    </footer>
  );
}
