import LegalPage, { legalMeta } from '../LegalPage';
export const metadata = legalMeta('terms', 'Terms and conditions', 'Terms for website, AI chatbot, voice agent and automation projects by DigiNova: scope, payment, ownership and support.');
export default function Page() { return <LegalPage slug="terms" title="Terms and conditions" />; }
