'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { SITE, wa, track } from '@/lib/site';

/* One question at a time. Tap an answer to move on. Last step asks name + WhatsApp number,
   then opens WhatsApp with every answer already typed to us. */
const QS = [
  { k: 'need', q: 'What do you need?', a: ['Business website', 'Website + AI chatbot', 'AI voice agent', 'AI automation', 'SEO for my website', 'Not sure yet'] },
  { k: 'business', q: 'What kind of business is it?', a: ['Shop or retail', 'Clinic or healthcare', 'Coaching or education', 'Service business', 'Startup or tech', 'Other'] },
  { k: 'size', q: 'How big is the project?', a: ['Small: 1 to 3 pages', 'Standard: up to 8 pages', 'Large: 10+ pages or app', 'Just AI, no website'] },
  { k: 'budget', q: 'What budget are you planning?', a: ['Under ₹15,000', '₹15,000 to ₹30,000', '₹30,000 to ₹75,000', '₹75,000+', 'Need advice'] },
  { k: 'when', q: 'When do you want to start?', a: ['Right away', 'Within 2 weeks', 'Within a month', 'Just exploring'] }
];
const LABEL = { need: 'Need', business: 'Business', size: 'Project size', budget: 'Budget', when: 'Start' };
const mood = (p) => (p < 30 ? 'Getting started' : p < 60 ? 'Halfway there' : p < 90 ? 'Almost finished' : 'Last step');

export default function LeadQuiz() {
  const path = usePathname();
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState({});
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(null);
  const total = QS.length + 1;
  const pct = done ? 100 : Math.round((step / total) * 100);

  const pick = (k, v) => { setAns((s) => ({ ...s, [k]: v })); track('quiz_answer', { q: k, a: v }); setTimeout(() => setStep((s) => s + 1), 160); };

  const finish = (e) => {
    e.preventDefault();
    const num = phone.replace(/[\s-]/g, '').replace(/^(\+?91)/, '');
    if (!/^[6-9]\d{9}$/.test(num)) { setErr('Please enter a valid 10 digit WhatsApp number.'); return; }
    setErr('');
    const lines = QS.map(({ k }) => `${LABEL[k]}: ${ans[k] || '-'}`).join('\n');
    const page = SITE.url + (path === '/' ? '/' : path);
    /* link first so WhatsApp shows the site preview card (image, title) to both sides */
    const msg = `${page}\n\nHi, I want to start a project.\n${name.trim() ? 'Name: ' + name.trim() + '\n' : ''}WhatsApp: +91 ${num}\n${lines}`;
    const link = wa(msg);
    setDone(link); track('generate_lead', { ...ans });
    window.open(link, '_blank', 'noopener');
  };

  const reset = () => { setStep(0); setAns({}); setName(''); setPhone(''); setDone(null); };
  const q = QS[step];

  return (
    <section className="band zone quiz-band" id="contact" aria-labelledby="h-quiz">
      <div className="wrap quiz-wrap">
        <div className="quiz-intro">
          <h2 id="h-quiz">Get a free quote in <span className="hl">30 seconds</span></h2>
          <p className="sub">Answer {QS.length} quick questions. Your answers come straight to us on WhatsApp and we reply within one working day.</p>
        </div>
        <div className="quiz" aria-live="polite">
          <div className="quiz-top">
            <span>{done ? 'Done' : mood(pct)}</span><span>{done ? total : Math.min(step + 1, total)} / {total}</span>
          </div>
          <div className="quiz-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><i style={{ width: Math.max(pct, 4) + '%' }} /></div>

          {done ? (
            <div className="quiz-step quiz-done" key="done">
              <svg className="tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg>
              <h3>Thank you! Your answers are ready.</h3>
              <p className="sub">WhatsApp has opened with your answers typed in. Just tap <b>Send</b>. If it did not open, use the button below.</p>
              <div className="row"><a className="btn" href={done} target="_blank" rel="noopener">Send on WhatsApp</a><button type="button" className="btn ghost" onClick={reset}>Start again</button></div>
            </div>
          ) : q ? (
            <div className="quiz-step" key={q.k}>
              <h3>{q.q}</h3>
              <div className="quiz-opts">
                {q.a.map((a) => <button key={a} type="button" className={'quiz-opt' + (ans[q.k] === a ? ' on' : '')} onClick={() => pick(q.k, a)}>{a}</button>)}
              </div>
              {step > 0 && <button type="button" className="quiz-back" onClick={() => setStep(step - 1)}>&#8592; Back</button>}
            </div>
          ) : (
            <form className="quiz-step" key="last" onSubmit={finish} noValidate>
              <h3>Where should we send your quote?</h3>
              <label htmlFor="qz-name">Your name (optional)</label>
              <input id="qz-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              <label htmlFor="qz-phone">WhatsApp number</label>
              <input id="qz-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!err} aria-describedby="qz-err" required />
              <div className="err-msg" id="qz-err">{err}</div>
              <button className="btn" type="submit">Done, send to WhatsApp</button>
              <button type="button" className="quiz-back" onClick={() => setStep(step - 1)}>&#8592; Back</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
