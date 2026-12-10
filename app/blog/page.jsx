import Link from 'next/link';
import { PageHero } from '@/components/Sections';
import JsonLd from '@/components/JsonLd';
import { POSTS } from '@/lib/blog';
import { SITE } from '@/lib/site';

export const metadata = {
  title: 'Blog: Website, SEO and AI Chatbot Guides for Small Business',
  description: 'Practical guides on website cost in India, SEO, AEO and GEO, AI chatbots and AI voice agents for small and growing businesses.',
  alternates: { canonical: '/blog' },
  openGraph: { url: '/blog', images: ['/og-image.png'] }
};

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Page() {
  return (
    <main id="main">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Blog', name: SITE.name + ' Blog', url: SITE.url + '/blog', blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: SITE.url + '/blog/' + p.slug, datePublished: p.date })) }} />
      <PageHero crumb="Blog" title="Guides to grow your business" accent="online" lede="Straight answers on website cost, SEO, AI chatbots and voice agents, written for business owners." />
      <section className="band tight"><div className="wrap">
        <div className="bl-grid">
          {POSTS.map((p) => (
            <Link key={p.slug} href={'/blog/' + p.slug} className="bl-card rv">
              <figure><img src={p.img} alt="" width="1200" height="800" loading="lazy" /><span>{p.tag}</span></figure>
              <div className="bl-body">
                <small>{fmt(p.date)} · {p.read} min read</small>
                <h2>{p.title}</h2>
                <p>{p.desc}</p>
                <span className="bl-go">Read article <i aria-hidden="true">&rarr;</i></span>
              </div>
            </Link>
          ))}
        </div>
      </div></section>
    </main>
  );
}
