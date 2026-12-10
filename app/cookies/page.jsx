import LegalPage, { legalMeta } from '../LegalPage';
export const metadata = legalMeta('cookies', 'Cookie policy', 'Which cookies the DigiNova website uses, why, and how to accept, decline or change your choice.');
export default function Page() { return <LegalPage slug="cookies" title="Cookie policy" />; }
