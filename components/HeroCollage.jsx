import { WORK } from '@/lib/site';
/* Hero picture: real project screenshots stacked in 3D, with live chat and call cards floating over them */
export default function HeroCollage() {
  const [a, b, c] = [WORK[0], WORK[1], WORK[4]];
  return (
    <div className="collage rv" aria-label="Screenshots of websites we built">
      <div className="col-stage">
        <figure className="shot s3"><img src={c.img} alt={c.n + ' website'} width="960" height="507" /></figure>
        <figure className="shot s2"><img src={b.img} alt={b.n + ' website'} width="960" height="507" /></figure>
        <figure className="shot s1"><span className="bar" aria-hidden="true"><i /><i /><i /><em>neurova.tech</em></span><img src={a.img} alt={a.n + ' website'} width="960" height="507" fetchPriority="high" /></figure>
      </div>
      <div className="chip chip-chat" aria-hidden="true">
        <span className="dot" /><div><b>AI chatbot</b><span>Clinic timings? Open 9 am to 8 pm. Shall I book you?</span></div>
      </div>
      <div className="chip chip-call" aria-hidden="true">
        <span className="wave2"><i /><i /><i /><i /><i /></span><div><b>Voice agent</b><span>Call answered, appointment booked</span></div>
      </div>
      <div className="chip chip-live" aria-hidden="true"><span className="pulse" />Live in 3 days</div>
    </div>
  );
}
