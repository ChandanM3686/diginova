import { WORK } from '@/lib/site';
export default function Showcase({ limit, items }) {
  const list = items || (limit ? WORK.slice(0, limit) : WORK);
  return (
    <ul className="show">
      {list.map((w, i) => (
        <li key={w.u} className={'show-card rv' + (i === 0 ? ' big' : '')}>
          <a href={w.u} rel="noopener" target="_blank">
            <span className="frame">
              <span className="bar" aria-hidden="true"><i /><i /><i /><em>{w.u.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}</em></span>
              <img src={w.img} alt={`${w.n} website homepage`} width="960" height="507" loading="lazy" decoding="async" />
            </span>
            <span className="show-tx">
              <span className="tags">{w.tags.map((t) => <span key={t}>{t}</span>)}</span>
              <h3>{w.n} <span className="arr" aria-hidden="true">&#8599;</span></h3>
              <p>{w.d}</p>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
