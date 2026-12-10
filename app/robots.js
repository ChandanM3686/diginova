import { SITE } from '@/lib/site';
export const dynamic = 'force-static';
const AI = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Bingbot'];
export default function robots() {
  return { rules: [{ userAgent: '*', allow: '/', disallow: '/404' }, ...AI.map((userAgent) => ({ userAgent, allow: '/' }))], sitemap: SITE.url + '/sitemap.xml' };
}
