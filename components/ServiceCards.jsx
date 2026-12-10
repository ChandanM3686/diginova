import Link from 'next/link';
/* Services page: photo cards. Each card links to its own service page. */
export default function ServiceCards({ items }) {
  return (
    <div className="sc3">
      {items.map((s, i) => (
        <Link key={s.t} href={s.href || '/services'} className="sc3-card rv">
          <figure className="sc3-img">
            <img src={s.img} alt="" width="1200" height="800" loading="lazy" />
            <span className="sc3-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="sc3-ic"><svg viewBox="0 0 44 44" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{s.icon}</svg></span>
          </figure>
          <div className="sc3-body">
            <h3>{s.t}</h3>
            <p>{s.d}</p>
            <ul>{s.more.slice(0, 3).map((m) => <li key={m}>{m}</li>)}</ul>
            <span className="sc3-go">View service <i aria-hidden="true">&rarr;</i></span>
          </div>
        </Link>
      ))}
    </div>
  );
}
