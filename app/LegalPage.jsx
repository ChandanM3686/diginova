import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { legal } from '@/lib/legal';

export const legalMeta = (slug, title, description) => ({
  title, description, alternates: { canonical: '/' + slug },
  openGraph: { title: title + ' | DigiNova', description, url: '/' + slug, images: ['/og-image.png'] }
});

export default function LegalPage({ slug, title }) {
  return (
    <main id="main">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
        { '@type': 'ListItem', position: 2, name: title, item: SITE.url + '/' + slug }] }} />
      <section className="band page-hero"><div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / {title}</nav>
        <h1>{title}</h1>
      </div></section>
      <section className="band"><div className="wrap"><article className="legal">
        <div dangerouslySetInnerHTML={{ __html: legal[slug].replace(/href="(\w+)\.html"/g, 'href="/$1"') }} />
      </article></div></section>
    </main>
  );
}
