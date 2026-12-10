import './globals.css';
import { Plus_Jakarta_Sans, Inter, Outfit } from 'next/font/google';
const head = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--f-head', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--f-body', display: 'swap' });
const hero = Outfit({ subsets: ['latin'], weight: ['600','700','800'], variable: '--f-hero', display: 'swap' });
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Fab from '@/components/Fab';
import CookieBanner from '@/components/CookieBanner';
import CallPopup from '@/components/CallPopup';
import SearchDialog from '@/components/SearchDialog';
import SiteEffects from '@/components/SiteEffects';
import Background3D from '@/components/Background3D';
import PullToRefresh from '@/components/PullToRefresh';
import ClickSound from '@/components/ClickSound';
import LeadQuiz from '@/components/LeadQuiz';
import { SITE } from '@/lib/site';

export const metadata = {
  keywords: ['website development company India', 'website design Maharashtra', 'business website ₹15000', 'affordable website design India', 'AI chatbot development India', 'WhatsApp chatbot for business', 'AI voice agent India', 'AI automation for small business', 'SEO services India', 'AEO and GEO optimization', 'website for small business', 'DigiNova'],
  ...(SITE.gscVerify ? { verification: { google: SITE.gscVerify } } : {}),
  metadataBase: new URL(SITE.url),
  title: { default: 'DigiNova | Websites Live in 3 Days from ₹15,000 + AI Chat & Voice Agents', template: '%s | DigiNova' },
  description: 'Business website with domain, SSL, hosting and SEO for ₹15,000, live in 3 days. AI chatbots, voice agents and automation. 3+ years serving clients in India, UK and US.',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'website', siteName: SITE.name, locale: 'en_IN',
    title: 'Business website with deployment for ₹15,000 | DigiNova',
    description: 'Websites, AI chatbots and AI voice agents for Indian businesses. Live in 3 days.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'DigiNova: business website with deployment for ₹15,000' }]
  },
  twitter: { card: 'summary_large_image' }
};
export const viewport = { themeColor: '#1240e0', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`no-js ${head.variable} ${body.variable} ${hero.variable}`}>
      {SITE.gtm && <head><script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE.gtm}');` }} /></head>}
      <body>
        {SITE.gtm && <noscript><iframe src={'https://www.googletagmanager.com/ns.html?id=' + SITE.gtm} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>}
        <a className="skip" href="#main">Skip to content</a>
        <Background3D />
        <PullToRefresh />
        <SiteEffects />
        <ClickSound />
        <Header />
        {children}
        <LeadQuiz />
        <Footer />
        <Fab />
        <CookieBanner />
        <CallPopup />
        <SearchDialog />
      </body>
    </html>
  );
}
