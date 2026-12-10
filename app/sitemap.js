import { SITE } from '@/lib/site';
import { SERVICE_PAGES } from '@/lib/services';
import { POSTS } from '@/lib/blog';
export const dynamic = 'force-static';
export default function sitemap() {
  const main = ['', '/services', '/ai-agents', '/pricing', '/work', '/about', '/faq', '/contact', '/blog', '/site-map', ...SERVICE_PAGES.map((s) => '/services/' + s.slug)];
  const legal = ['/privacy', '/terms', '/refund', '/cookies', '/disclaimer'];
  const posts = POSTS.map((p) => ({ url: SITE.url + '/blog/' + p.slug, lastModified: p.date, priority: 0.7 }));
  return [...posts, ...main.map((p) => ({ url: SITE.url + (p || '/'), lastModified: SITE.updatedIso, priority: p ? 0.8 : 1 })), ...legal.map((p) => ({ url: SITE.url + p, lastModified: SITE.updatedIso, priority: 0.3 }))];
}
