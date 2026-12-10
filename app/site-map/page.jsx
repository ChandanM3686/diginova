import Link from 'next/link';
import { PageHero } from '@/components/Sections';
import { SERVICE_PAGES } from '@/lib/services';
import { POSTS } from '@/lib/blog';

export const metadata = {
  title: 'Site Map: All Pages',
  description: 'Every page on DigiNova: services, AI agents, pricing, work, blog guides, FAQ, contact and legal pages.',
  alternates: { canonical: '/site-map' },
  openGraph: { url: '/site-map', images: ['/og-image.png'] }
};
const GROUPS = [
  ['Main pages', [['/', 'Home'], ['/services', 'Services'], ['/ai-agents', 'AI agents'], ['/pricing', 'Pricing'], ['/work', 'Our work'], ['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact'], ['/blog', 'Blog']]],
  ['Services', SERVICE_PAGES.map((s) => ['/services/' + s.slug, s.name])],
  ['Blog guides', POSTS.map((p) => ['/blog/' + p.slug, p.title])],
  ['Legal', [['/privacy', 'Privacy policy'], ['/terms', 'Terms and conditions'], ['/refund', 'Refund policy'], ['/cookies', 'Cookie policy'], ['/disclaimer', 'Disclaimer']]],
  ['For search engines and AI', [['/sitemap.xml', 'XML sitemap'], ['/robots.txt', 'robots.txt'], ['/llms.txt', 'llms.txt']]]
];
export default function Page() {
  return (
    <main id="main">
      <PageHero crumb="Site map" title="Every page," accent="in one place" lede="Find any page on our website quickly." />
      <section className="band tight"><div className="wrap smap">
        {GROUPS.map(([h, ls]) => <div key={h} className="smap-g"><h2>{h}</h2><ul>{ls.map(([u, t]) => <li key={u}>{u.includes('.') ? <a href={u}>{t}</a> : <Link href={u}>{t}</Link>}</li>)}</ul></div>)}
      </div></section>
    </main>
  );
}
