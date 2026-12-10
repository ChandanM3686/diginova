'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SITE, wa, track, gmail } from '@/lib/site';

const EMPTY = { name: '', phone: '', email: '', service: '', msg: '', agree: false, website: '' };
const RULES = {
  name: (v) => v.trim().length >= 2 || 'Please enter your name.',
  phone: (v) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s/g, '')) || 'Enter a valid 10 digit Indian mobile number.',
  email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email or leave it empty.',
  service: (v) => !!v || 'Choose what you need.',
  msg: (v) => v.trim().length >= 10 || 'Tell us a little about your business (10+ characters).',
  agree: (v) => v || 'Please accept the privacy policy.'
};
const SERVICES = ['Business website (₹15,000)', 'Website and AI chatbot', 'AI voice agent', 'AI agents and automation', 'SEO for existing website'];

export default function ContactForm() {
  const [v, setV] = useState(EMPTY);
  const [err, setErr] = useState({});
  const [note, setNote] = useState(null); // {type:'ok'|'bad', text}
  const [message, setMessage] = useState('');
  const [links, setLinks] = useState(null);
  const started = useRef(0), dlg = useRef(null), formRef = useRef(null);
  useEffect(() => { started.current = Date.now(); }, []);

  const check = (k, val = v[k]) => { const r = RULES[k]?.(val); const m = r === true ? '' : r; setErr((e) => ({ ...e, [k]: m })); return !m; };
  const change = (e) => { const { name, type, checked, value } = e.target; const val = type === 'checkbox' ? checked : value; setV((s) => ({ ...s, [name]: val })); if (err[name]) check(name, val); };
  const blur = (e) => check(e.target.name);

  const submit = (e) => {
    e.preventDefault(); setNote(null); setLinks(null);
    const res = Object.keys(RULES).map((k) => [k, check(k)]);
    const bad = res.find(([, ok]) => !ok);
    if (bad) { setNote({ type: 'bad', text: 'Please fix the highlighted fields.' }); formRef.current?.elements[bad[0]]?.focus(); track('form_error'); return; }
    if (v.website || Date.now() - started.current < 3000) { setNote({ type: 'bad', text: 'Something went wrong. Please call or WhatsApp us instead.' }); return; }
    let utm = {}; try { utm = JSON.parse(localStorage.getItem('utm') || '{}'); } catch (x) {}
    let pr = []; try { pr = JSON.parse(sessionStorage.getItem("priorities") || "[]"); } catch (x) {}
    const top = pr.slice(0, 3).map((p, i) => (i + 1) + ". " + p).join("\n");
    const src = Object.entries(utm).map(([a, b]) => a + '=' + b).join(', ');
    setMessage(`Hello, I am ${v.name}.\nNeed: ${v.service}\nPhone: ${v.phone}${v.email ? '\nEmail: ' + v.email : ''}\n${v.msg}${top ? "\nMy priorities:\n" + top : ""}${src ? '\n(Source: ' + src + ')' : ''}`);
    dlg.current?.showModal();
  };

  const confirm = () => {
    dlg.current?.close();
    setLinks({ wa: wa(message), mail: gmail('Website enquiry', message) });
    setNote({ type: 'ok', text: 'Your enquiry is ready. Tap below to send it on WhatsApp, or email it. We reply within one working day.' });
    track('generate_lead', { service: v.service });
    setV(EMPTY); setErr({});
  };

  const field = (k) => ({ id: k, name: k, value: v[k], onChange: change, onBlur: blur, 'aria-invalid': !!err[k], 'aria-describedby': 'e-' + k });
  const Err = ({ k }) => <div className="err-msg" id={'e-' + k} aria-live="polite">{err[k]}</div>;

  return (
    <>
      <form ref={formRef} id="enquiry" className="rv" noValidate onSubmit={submit}>
        <div><label htmlFor="name">Your name</label><input {...field('name')} autoComplete="name" required /><Err k="name" /></div>
        <div><label htmlFor="phone">Mobile number</label><input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" required placeholder="98765 43210" /><Err k="phone" /></div>
        <div><label htmlFor="email">Email (optional)</label><input {...field('email')} type="email" autoComplete="email" /><Err k="email" /></div>
        <div><label htmlFor="service">What do you need?</label>
          <select {...field('service')} required><option value="">Choose one</option>{SERVICES.map((s) => <option key={s}>{s}</option>)}</select><Err k="service" /></div>
        <div><label htmlFor="msg">About your business</label><textarea {...field('msg')} rows={4} required /><Err k="msg" /></div>
        <div className="hp" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={change} /></div>
        <div>
          <label style={{ fontWeight: 400, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <input type="checkbox" name="agree" id="agree" checked={v.agree} onChange={change} aria-invalid={!!err.agree} style={{ width: 22, minHeight: 22, marginTop: 3 }} />
            <span>I agree to be contacted and accept the <Link href="/privacy">privacy policy</Link>.</span>
          </label><Err k="agree" />
        </div>
        <button className="btn" type="submit">Send enquiry</button>
        <div className={'note' + (note ? ' ' + note.type : '')} role="status" aria-live="polite">{note?.type === 'ok' && <svg className="tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg>}<span>{note?.text}</span></div>
        {links && <div className="row"><a className="btn" href={links.wa} rel="noopener">Send on WhatsApp</a><a className="btn ghost" href={links.mail}>Send by email</a></div>}
      </form>

      <dialog ref={dlg} aria-labelledby="cTitle">
        <div className="dlg">
          <h3 id="cTitle">Send this enquiry?</h3>
          <p style={{ color: 'var(--soft)' }}>Please check your details. You can send it on WhatsApp or by email on the next step.</p>
          <pre style={{ whiteSpace: 'pre-wrap', background: 'var(--zone)', padding: 12, borderRadius: 8, font: "15px/1.5 var(--f-body),sans-serif" }}>{message}</pre>
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <button className="btn ghost" type="button" onClick={() => dlg.current?.close()}>Edit details</button>
            <button className="btn" type="button" onClick={confirm}>Yes, continue</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
