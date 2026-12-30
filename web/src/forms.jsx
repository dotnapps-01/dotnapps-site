import { useEffect, useId, useRef, useState } from 'react'
import { Globe, Sparkles, ShoppingCart, Table2, Palette, CircleQuestionMark, X } from 'lucide-react'
import './forms.css'
import { apps, AppIcon, Logo } from './lib.jsx'

/* Every form on the site: numbered questions on the left, and a letter on the right that writes itself from the answers.
   site.js opens, checks and sends them. A question with `ask` is not a field of its own in the admin or the CRM: its answer goes under the message. */
const people = { ask: 'People', name: 'team', legend: 'How many people would use it?', options: ['Just me', '2 to 10 people', '11 to 50 people', 'More than 50 people'] }
const text = (name, label, rest) => ({ name, label, required: true, error: 'Please write a line or two', long: true, ...rest })
const you = (company, mail = 'Email') => [
  { name: 'name', label: 'Your name', required: true, autoComplete: 'name', error: 'Please write your name' },
  { name: 'email', label: mail, type: 'email', required: true, autoComplete: 'email', error: 'Please write it like name@company.com' },
  company && { name: 'company', label: 'Company (optional)', autoComplete: 'organization' },
  { name: 'phone', label: 'Phone or WhatsApp (optional)', type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '+91' },
].filter(Boolean)
const reply = ['A person reads it', 'Whoever would do the work, not a sales desk.']
const FORMS = {
  project: {
    button: 'Send my note', message: 'detail',
    asks: [
      { ask: 'Needs', name: 'need', many: true, legend: 'What do you need?', hint: 'Pick any', options: ['A website or app', 'AI or automation', 'An online store or bookings', 'To get off spreadsheets', 'Design', 'Help choosing'], icons: [Globe, Sparkles, ShoppingCart, Table2, Palette, CircleQuestionMark] },
      text('detail', 'What is slowing you down, or what are you building?', { placeholder: 'e.g. Enquiries come on WhatsApp and we lose half of them' }),
      people, { ask: 'When', name: 'when', legend: 'When would you like it?', options: ['As soon as possible', 'In 1 to 3 months', 'Later', 'No date yet'] },
    ], you: you(true, 'Work email'),
    letter: (a) => [['We need ', a.need, '.'], ['It is for ', a.team, '.'], ['We would like it ', a.when, '.']],
    next: [reply, ['We reply by email', 'With questions, if something is not clear yet.'], ['You get a price', 'Fixed, once the scope is clear.']],
  },
  contact: {
    button: 'Send my note', message: 'message',
    asks: [
      { ask: 'About', name: 'topic', legend: 'What is it about?', options: ['A product', 'A service', 'Something to build', 'Working together', 'Something else'] },
      text('message', 'Your message', { placeholder: 'Three lines are enough' }),
    ], you: you(),
    letter: (a) => [['I am writing about ', a.topic, '.']],
    next: [reply, ['We reply by email', 'To the address you give here.']],
  },
  businessos: {
    button: 'Request access', message: 'detail',
    asks: [
      { ask: 'Apps', name: 'apps', many: true, legend: 'Which apps would you start with?', hint: 'Pick any', options: apps.map((x) => x.name), ids: apps.map((x) => x.id) },
      { ask: 'Today', name: 'today', many: true, legend: 'What do you use today?', hint: 'Pick any', options: ['Spreadsheets', 'Paper', 'WhatsApp groups', 'Other software'] },
      people, text('detail', 'What should it do for you first?', { placeholder: 'e.g. Quotes and GST invoices for a 12-person sales team' }),
    ], you: you(true, 'Work email'),
    letter: (a) => [['We would like to start with ', a.apps, '.', true], ['It is for ', a.team, '.'], ['Today we use ', a.today, '.']],
    next: [reply, ['We show you round', 'With the apps you picked.'], ['We bring your data in', 'From spreadsheets, so nobody types it again.']],
  },
  careers: {
    button: 'Send application', message: 'note',
    asks: [
      { name: 'role', legend: 'Which role?', options: ['Senior Engineer', 'Product Designer', 'Other'], first: true },
      { ask: 'Strongest in', name: 'skills', many: true, legend: 'What are you strongest in?', hint: 'Pick any', options: ['Front end', 'Back end', 'Mobile', 'AI', 'Interfaces', 'Research'] },
      { name: 'link', label: 'Portfolio or LinkedIn (optional)', type: 'url', inputMode: 'url', autoComplete: 'url', placeholder: 'https://', error: 'Please check the link' },
      text('note', 'Something you made and are proud of (optional)', { required: false, placeholder: 'What it is, and which part was yours' }),
      { ask: 'Can start', name: 'start', legend: 'When could you start?', options: ['Straight away', 'Within a month', 'In 1 to 3 months', 'Later'] },
    ], you: you(),
    letter: (a) => [['I would like to join as ', a.role && (a.role === 'Other' ? 'something else' : 'a ' + a.role), '.', true], ['I am strongest in ', a.skills, '.', true], ['I could start ', a.start, '.']],
    next: [['We read it', 'If it fits, we reply by email.'], ['We talk about real work', 'Yours first, then a problem we have now.']],
  },
}
const low = (s) => (/^(AI|WhatsApp)\b/.test(s) ? s : s[0].toLowerCase() + s.slice(1))
const list = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : a[0])

function Field({ f, error, id, n }) {
  const { name, label, error: _, long, ...rest } = f, Tag = long ? 'textarea' : 'input'
  return <div className={'field' + (n ? ' q' : '')}><label>{n && <i aria-hidden="true">{n}</i>}{label}<Tag type={long ? undefined : 'text'} name={name} maxLength={long ? 3000 : undefined} aria-invalid={error ? true : undefined} aria-describedby={error ? id : undefined} {...rest} /></label>{error && <p className="err" id={id}>{error}</p>}</div>
}
const Choice = ({ q, n }) => <fieldset className={q.icons || q.ids ? 'tiles' : 'chips-in'} data-ask={q.ask} data-name={q.name}><legend><i aria-hidden="true">{n}</i><span>{q.legend}</span>{q.hint && <small>{q.hint}</small>}</legend><div>{q.options.map((o, i) => { const I = q.icons?.[i]; return <label key={o}><input type={q.many ? 'checkbox' : 'radio'} name={q.name} value={o} defaultChecked={q.first && !i} />{I && <I size={18} strokeWidth={1.75} aria-hidden="true" />}{q.ids && <AppIcon id={q.ids[i]} size={20} />}<span>{o}</span></label> })}</div></fieldset>

/* a gap in the letter, until it is answered */
const Gap = ({ v, w = 90 }) => (v ? <b key={v}>{v}</b> : <u style={{ width: w }} />)

export function Form({ form, label, hidden }) {
  const { asks, you, letter, next, button, message } = FORMS[form], box = useRef(null), id = useId()
  const [d, setD] = useState({}), [errs, setErrs] = useState({}), [sent, setSent] = useState(false)
  const read = () => { const o = {}; new FormData(box.current).forEach((v, k) => { (o[k] ??= []).push(v) }); setD(o) }
  useEffect(() => {
    const el = box.current, done = () => setSent(true)
    /* after sending, the fields empty but the letter stays */
    const clear = () => setTimeout(() => { setErrs({}); setSent((s) => { if (!s) read(); return s }) })
    read(); el.addEventListener('dn:sent', done); el.addEventListener('reset', clear)
    return () => { el.removeEventListener('dn:sent', done); el.removeEventListener('reset', clear) }
  }, [])
  const all = [...asks, ...you], wrong = (el) => all.find((f) => f.name === el.name)?.error
  const invalid = (e) => { e.preventDefault(); const el = e.target; setErrs((x) => ({ ...x, [el.name]: wrong(el) })); if (box.current.querySelector('input:invalid, textarea:invalid') === el) el.focus() }
  const input = (e) => { const el = e.target; setSent(false); read(); if (el.name && el.validity?.valid) setErrs((x) => (x[el.name] ? { ...x, [el.name]: undefined } : x)) }
  const leave = (e) => { const el = e.target; if (el.type === 'url' && /^[^\s:/]+\.\S+$/.test(el.value)) { el.value = 'https://' + el.value; read() } if (el.value && el.validity && !el.validity.valid) setErrs((x) => ({ ...x, [el.name]: wrong(el) })) }
  const one = (k) => d[k]?.[0]?.trim(), said = Object.fromEntries(asks.filter((q) => q.options).map((q) => [q.name, d[q.name] && list(d[q.name])]))
  const field = (f, n) => <Field key={f.name} f={f} n={n} error={errs[f.name]} id={id + f.name} />
  return <form ref={box} className="mform" data-form={form} aria-label={label} hidden={hidden} onInvalidCapture={invalid} onInput={input} onBlur={leave}>
    <div className="qs">{asks.map((q, i) => q.options ? <Choice key={q.name} q={q} n={i + 1} /> : field(q, i + 1))}
      <fieldset className="you"><legend><i aria-hidden="true">{asks.length + 1}</i><span>Where do we reply?</span></legend><div>{you.map((f) => field(f))}</div></fieldset></div>
    <aside className={'letter' + (sent ? ' sent' : '')} aria-label="Your note"><div className="paper" aria-hidden="true"><div className="to"><Logo /><span>{sent ? 'Sent' : 'Your note so far'}</span></div>
      <p>Hi Dotnapps,</p>
      <p>I am <Gap v={one('name')} />{you.some((f) => f.name === 'company') && <> from <Gap v={one('company')} w={110} /></>}. {letter(said).map(([a, v, z, keep]) => <span key={a}>{a}<Gap v={v && (keep ? v : low(v))} w={120} />{z} </span>)}</p>
      {one(message) ? <p className="own">{one(message)}</p> : <p className="lines"><u /><u /><u /></p>}
      {asks.some((f) => f.name === 'link') && <p>My work: <Gap v={one('link')} w={140} /></p>}
      <p className="sign">You can reach me at <Gap v={one('email')} w={140} />{one('phone') && <> or <b>{one('phone')}</b></>}.</p></div>
      <ol>{next.map(([h, p]) => <li key={h}><strong>{h}</strong><span>{p}</span></li>)}</ol></aside>
    <div className="send"><button className="btn btn--solid" type="submit">{button}</button><p className="form-note">We’ll only use your details to reply to you.</p>
      <p className="mform-done" role="status" hidden>Thanks, your email app should open with the message ready to send.</p></div>
  </form>
}

/* the pop-up: one window that holds every form, site.js shows the right one */
export const Popup = () => <dialog className="modal" id="formModal" aria-labelledby="modalTitle"><div className="modal-inner"><div className="modal-head"><div><h3 id="modalTitle" data-modal-title="" /><p data-modal-sub="" /></div><button className="modal-close" type="button" aria-label="Close" data-modal-close=""><X size={20} aria-hidden="true" /></button></div>{['project', 'contact', 'businessos'].map((f) => <Form key={f} form={f} hidden />)}</div></dialog>
