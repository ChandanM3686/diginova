import LegalPage, { legalMeta } from '../LegalPage';
export const metadata = legalMeta('privacy', 'Privacy policy', 'How DigiNova collects, uses and protects your personal data, in line with the Digital Personal Data Protection Act, 2023.');
export default function Page() { return <LegalPage slug="privacy" title="Privacy policy" />; }
