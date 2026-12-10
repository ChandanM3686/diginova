import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { POSTS, findPost } from '@/lib/blog';
import { SITE, wa } from '@/lib/site';

export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params; const p = findPost(slug); if (!p) return {};
  return { title: p.title, description: p.desc, alternates: { canonical: '/blog/' + p.slug },
    openGraph: { type: 'article', url: '/blog/' + p.slug, images: ['/og-image.png'], publishedTime: p.date } };
}
const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const id = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default async function Page({ params }) {
  const { slug } = await params; const p = findPost(slug); if (!p) notFound();
  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <main id="main">
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
        { '@type': 'BlogPosting', headline: p.title, description: p.desc, image: SITE.url + p.img, datePublished: p.date, dateModified: p.date, author: { '@type': 'Organization', name: SITE.name, url: SITE.url }, publisher: { '@id': SITE.url + '/#org' }, mainEntityOfPage: SITE.url + '/blog/' + p.slug },
        { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE.url + '/blog' }, { '@type': 'ListItem', position: 3, name: p.title, item: SITE.url + '/blog/' + p.slug }] }] }} />
      <article className="band post"><div className="wrap post-wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {p.tag}</nav>
        <h1>{p.title}</h1>
        <p className="post-meta">{fmt(p.date)} · {p.read} min read · By {SITE.name}</p>
        <figure className="post-img"><img src={p.img} alt={p.title} width="1200" height="800" /></figure>
        <div className="post-answer"><b>Quick answer</b><p>{p.answer}</p></div>
        <nav className="post-toc" aria-label="In this article"><b>In this article</b><ol>{p.sections.map(([h]) => <li key={h}><a href={'#' + id(h)}>{h}</a></li>)}<li><a href="#faq">Frequently asked questions</a></li></ol></nav>
        {p.sections.map(([h, ps]) => <section key={h}><h2 id={id(h)}>{h}</h2>{ps.map((t) => <p key={t}>{t}</p>)}</section>)}
        <section><h2 id="faq">Frequently asked questions</h2>{p.faq.map(([q, a]) => <div key={q} className="post-faq"><h3>{q}</h3><p>{a}</p></div>)}</section>
        <div className="post-cta"><div><b>Need a website or AI chatbot?</b><span>Fixed price from ₹15,000. Live in 3 days.</span></div><div className="row"><Link className="btn" href="/contact">Get a free quote</Link><a className="btn ghost" href={wa('Hi, I read your article: ' + p.title)} rel="noopener">WhatsApp us</a></div></div>
      </div></article>
      <section className="band tight"><div className="wrap"><h2>More guides</h2><div className="bl-grid">
        {others.map((o) => <Link key={o.slug} href={'/blog/' + o.slug} className="bl-card"><figure><img src={o.img} alt="" width="1200" height="800" loading="lazy" /><span>{o.tag}</span></figure><div className="bl-body"><h2>{o.title}</h2><span className="bl-go">Read article <i aria-hidden="true">&rarr;</i></span></div></Link>)}
      </div></div></section>
    </main>
  );
}
