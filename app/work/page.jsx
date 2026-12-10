import { PageHero, WorkBlock, CtaBand } from '@/components/Sections';
export const metadata = {
  title: 'Portfolio: Website and AI Projects for Clients in India, UK and US',
  description: 'Websites, SaaS apps and AI agents built over 3+ years for clients in India, UK and US, including Neurova, Cegura Tech and AstroVeda.',
  alternates: { canonical: '/work' },
  openGraph: { url: '/work', images: ['/og-image.png'] }
};
export default function Page() {
  return (
    <main id="main">
      <PageHero crumb="Work" title="3+ years of client work for" accent="India, UK and US" lede="Since 2023 we have built websites, web apps and AI agents for businesses in India, the UK and the US. A few recent projects are below; open them and judge the quality yourself." />
      <WorkBlock />
      <section className="band tight"><div className="wrap"><p className="work-note">Except AstroVeda, the projects above were designed and built by our team for <strong>Cegura Technologies</strong> and its clients. AstroVeda is our own project. Names and logos belong to their owners. See our <a href="/disclaimer">disclaimer</a>.</p></div></section>
      <CtaBand />
    </main>
  );
}
