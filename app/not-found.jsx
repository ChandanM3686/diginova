import Link from 'next/link';
export const metadata = { title: 'Page not found', robots: { index: false, follow: true } };
export default function NotFound() {
  return (
    <main id="main" className="band"><article className="legal">
      <h1>Page not found</h1>
      <p>This page has moved or never existed. The link may be old or have a typo.</p>
      <div className="row"><Link className="btn" href="/">Go to the homepage</Link><Link className="btn ghost" href="/#contact">Contact us</Link></div>
      <h2>Popular pages</h2>
      <ul><li><Link href="/#pricing">Business website for ₹15,000</Link></li><li><Link href="/#services">AI chatbots and voice agents</Link></li><li><Link href="/#work">Our work</Link></li><li><Link href="/#faq">FAQ</Link></li></ul>
    </article></main>
  );
}
