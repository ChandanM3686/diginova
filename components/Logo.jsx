import Link from 'next/link';
/* DigiNova logo: circuit "D" mark (from the brand logo file) plus the wordmark. */
export function Mark({ size = 40 }) {
  return <img className="logo-mark" src="/logo-mark.png" alt="" width={size} height={size} />;
}
export default function Logo({ light }) {
  return (
    <Link className={'logo' + (light ? ' light' : '')} href="/" aria-label="DigiNova home">
      <Mark />
      <span className="wm"><span className="wm-a">Digi<em>Nova</em></span><span className="wm-b">Web &amp; AI Studio</span></span>
    </Link>
  );
}
