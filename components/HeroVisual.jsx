/* Hero visual: a real team photo with small floating result cards. */
export default function HeroVisual() {
  return (
    <div className="hv3 rv">
      <figure className="hv3-photo"><img src="/img/hero.webp" alt="Our team building a client website" width="1200" height="800" fetchPriority="high" /></figure>
      <div className="hv3-card hv3-a" aria-hidden="true">
        <span className="hv3-ic">&#8599;</span>
        <div><b>+42% enquiries</b><span>after the new website</span></div>
      </div>
      <div className="hv3-card hv3-b" aria-hidden="true">
        <p className="hv3-q">Do you deliver on Sunday?</p>
        <p className="hv3-r">Yes, 10 am to 6 pm. Shall I book a slot?</p>
        <span className="hv3-tag">AI chatbot</span>
      </div>
      <div className="hv3-card hv3-c" aria-hidden="true"><b>3 days</b><span>to go live</span></div>
    </div>
  );
}
