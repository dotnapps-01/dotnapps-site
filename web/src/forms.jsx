import { useEffect, useId, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Globe, Sparkles, ShoppingCart, Table2, Palette, CircleQuestionMark, X } from 'lucide-react'
import './forms.css'
import { apps, AppIcon } from './lib.jsx'

/* Every form on the site: one question at a time, the last one asks where to reply.
   site.js opens and sends them. A question with `ask` is not a field of its own in the admin or the CRM: its answer goes under the message.
   `by` changes a question to fit what was picked in the first one (`many`: more than one picked); this wins over wording set in the admin. */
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
    button: 'Send my note', message: 'detail', sent: 'Your note is with us',
    asks: [
      { ask: 'Needs', name: 'need', many: true, legend: 'What do you need?', hint: 'Pick any', options: ['A website or app', 'AI or automation', 'An online store or bookings', 'To get off spreadsheets', 'Design', 'Help choosing'], icons: [Globe, Sparkles, ShoppingCart, Table2, Palette, CircleQuestionMark] },
      text('detail', 'What is slowing you down, or what are you building?', { placeholder: 'e.g. Enquiries come on WhatsApp and we lose half of them', by: {
        'A website or app': { label: 'What should the website or app do?', placeholder: 'e.g. Show our courses and take enquiries' },
        'AI or automation': { label: 'Which job should run by itself?', placeholder: 'e.g. Replying to enquiries on WhatsApp at night' },
        'An online store or bookings': { label: 'What do you sell, or what do people book?', placeholder: 'e.g. Handmade soap, about 40 items' },
        'To get off spreadsheets': { label: 'What do you keep in spreadsheets today?', placeholder: 'e.g. Stock, salaries and customer payments' },
        Design: { label: 'What should we design?', placeholder: 'e.g. A logo and a website for a new cafe' },
        'Help choosing': { label: 'What is slowing you down?' },
        many: { label: 'Tell us a little about each one', placeholder: 'One line for each is enough' },
      } }),
      people, { ask: 'When', name: 'when', legend: 'When would you like it?', options: ['As soon as possible', 'In 1 to 3 months', 'Later', 'No date yet'] },
    ], you: you(true, 'Work email'),
    next: [reply, ['We reply by email', 'With questions, if something is not clear yet.'], ['You get a price', 'Fixed, once the scope is clear.']],
  },
  contact: {
    button: 'Send my note', message: 'message', sent: 'Your note is with us',
    asks: [
      { ask: 'About', name: 'topic', legend: 'What is it about?', options: ['A product', 'A service', 'Something to build', 'Working together', 'Something else'] },
      text('message', 'Your message', { placeholder: 'Three lines are enough', by: {
        'A product': { label: 'What would you like to know about it?', placeholder: 'e.g. Would Orkha suit a clinic with 10 people?' },
        'A service': { label: 'Which service, and what for?', placeholder: 'e.g. WhatsApp replies for a clinic' },
        'Something to build': { label: 'What would you like to build?', placeholder: 'e.g. An app for our delivery drivers' },
        'Working together': { label: 'How could we work together?', placeholder: 'e.g. We are a design studio looking for developers' },
      } }),
    ], you: you(),
    next: [reply, ['We reply by email', 'To the address you give here.']],
  },
  businessos: {
    button: 'Request access', message: 'detail', sent: 'Your note is with us',
    asks: [
      { ask: 'Apps', name: 'apps', many: true, legend: 'Which apps would you start with?', hint: 'Pick any', options: apps.map((x) => x.name), ids: apps.map((x) => x.id) },
      { ask: 'Today', name: 'today', many: true, legend: 'What do you use today?', hint: 'Pick any', options: ['Spreadsheets', 'Paper', 'WhatsApp groups', 'Other software'], by: {
        Operations: { legend: 'How do you run the daily work today?' }, Work: { legend: 'Where do you keep tasks today?' }, Projects: { legend: 'How do you follow projects today?' },
        HR: { legend: 'Where are your staff records today?' }, CRM: { legend: 'Where do you keep your leads today?' }, 'Social Media': { legend: 'How do you plan your posts today?' },
        Invoice: { legend: 'How do you make invoices today?' }, SaaS: { legend: 'How do you follow subscriptions today?' }, Books: { legend: 'How do you keep the accounts today?' },
      } },
      people, text('detail', 'What should it do for you first?', { placeholder: 'e.g. Quotes and GST invoices for a 12-person sales team' }),
    ], you: you(true, 'Work email'),
    next: [reply, ['We show you round', 'With the apps you picked.'], ['We bring your data in', 'From spreadsheets, so nobody types it again.']],
  },
  careers: {
    button: 'Send application', message: 'note', sent: 'Your application is with us',
    asks: [
      { name: 'role', legend: 'Which role?', options: ['Senior Engineer', 'Product Designer', 'Other'], first: true },
      { ask: 'Strongest in', name: 'skills', many: true, legend: 'What are you strongest in?', hint: 'Pick any', options: ['Front end', 'Back end', 'Mobile', 'AI', 'Databases', 'Cloud'], by: {
        'Product Designer': { options: ['Interfaces', 'Research', 'Mobile', 'Prototypes', 'Brand', 'Motion'] },
        Other: { legend: 'What do you do best?', options: ['Sales', 'Marketing', 'Customer support', 'Writing', 'Running projects', 'Something else'] },
      } },
      { legend: 'Show us your work', fields: [{ name: 'link', label: 'Portfolio or LinkedIn (optional)', type: 'url', inputMode: 'url', autoComplete: 'url', placeholder: 'https://', error: 'Please check the link' }, text('note', 'Something you made and are proud of (optional)', { required: false, placeholder: 'What it is, and which part was yours' })] },
      { ask: 'Can start', name: 'start', legend: 'When could you start?', options: ['Straight away', 'Within a month', 'In 1 to 3 months', 'Later'] },
    ], you: you(),
    next: [['We read it', 'If it fits, we reply by email.'], ['We talk about real work', 'Yours first, then a problem we have now.']],
  },
}

const Field = ({ f: { name, label, error: _, long, ...rest }, error, id, big }) => { const Tag = long ? 'textarea' : 'input'; return <div className={'field' + (big ? ' big' : '')}><label>{label}<Tag type={long ? undefined : 'text'} name={name} maxLength={long ? 3000 : undefined} aria-invalid={error ? true : undefined} aria-describedby={error ? id : undefined} {...rest} /></label>{error && <p className="err" id={id}>{error}</p>}</div> }
const Choice = ({ q }) => <fieldset className={'picks n' + q.options.length} data-ask={q.ask} data-name={q.name}><legend tabIndex="-1"><span>{q.legend}</span><small>{q.many ? 'Pick any' : 'Pick one'}</small></legend><div>{q.options.map((o, i) => { const I = q.icons?.[i]; return <label key={o}><input type={q.many ? 'checkbox' : 'radio'} name={q.name} value={o} defaultChecked={q.first && !i} />{I && <I size={20} strokeWidth={1.6} aria-hidden="true" />}{q.ids && <AppIcon id={q.ids[i]} size={24} />}<span>{o}</span><Check className="tick" size={16} strokeWidth={2.2} aria-hidden="true" /></label> })}</div></fieldset>

export function Form({ form, label, hidden }) {
  const { asks, you, next, button, message, sent: thanks } = FORMS[form], [first] = asks, start = first.first ? first.options[0] : ''
  const [picked, setPicked] = useState(start), fit = (q) => ({ ...q, by: undefined, ...q.by?.[picked.includes('|') ? 'many' : picked] })
  const steps = [...asks.map(fit), { legend: 'Where do we reply?', fields: you }], last = steps.length - 1
  const box = useRef(null), moved = useRef(false), id = useId(), [at, setAt] = useState(0), [errs, setErrs] = useState({}), [sent, setSent] = useState(false)
  const all = steps.flatMap((q) => q.fields || q), part = (i) => box.current.querySelectorAll('.step')[i], wrong = (el) => all.find((f) => f.name === el.name)?.error
  const read = () => setPicked([...box.current.querySelectorAll(`[name=${first.name}]:checked`)].map((el) => el.value).join('|'))
  const go = (i) => { moved.current = true; read(); setAt(i) }
  useEffect(() => {
    /* after sending, the fields empty and the thank-you stays */
    const el = box.current, done = () => setSent(true), clear = () => { setErrs({}); setPicked(start); moved.current = false; setAt(0) }
    el.addEventListener('dn:sent', done); el.addEventListener('reset', clear)
    return () => { el.removeEventListener('dn:sent', done); el.removeEventListener('reset', clear) }
  }, [])
  /* a new question starts at the top, with the cursor in it */
  useEffect(() => {
    if (!moved.current) return
    if (box.current.getBoundingClientRect().top < 0) box.current.scrollIntoView()
    const p = part(at); (p.querySelector('[aria-invalid]') || p.querySelector('.field :is(input, textarea)') || p.querySelector('legend')).focus({ preventScroll: true })
  }, [at])
  useEffect(() => { if (sent) box.current.querySelector('.sent-title').focus() }, [sent])
  /* true when everything in this question is right; otherwise the first wrong box gets the cursor */
  const check = (i) => { const bad = [...part(i).querySelectorAll('input, textarea')].filter((el) => el.willValidate && !el.validity.valid); if (bad[0]) { setErrs((x) => ({ ...x, ...Object.fromEntries(bad.map((el) => [el.name, wrong(el)])) })); bad[0].focus() } return !bad[0] }
  const onward = () => { if (check(at)) go(at + 1) }
  const enter = (e) => { if (e.key === 'Enter' && e.target.matches('input') && at < last && !e.nativeEvent.isComposing) { e.preventDefault(); onward() } }
  /* site.js sends the form; it only hears about it when the last question is reached and everything is right */
  const submit = (e) => { const i = at < last ? at : steps.findIndex((_, k) => !check(k)); if (i < 0) return; e.preventDefault(); e.stopPropagation(); at < last ? onward() : go(i) }
  const input = (e) => {
    const el = e.target; setSent(false); read()
    if (el.name && el.validity?.valid) setErrs((x) => (x[el.name] ? { ...x, [el.name]: undefined } : x))
    /* opened from a service: site.js has written its name in the message, so start there */
    if (el.name === message && !e.nativeEvent.isTrusted && !at) go(steps.findIndex((q) => q.name === message))
  }
  const leave = (e) => { const el = e.target; if (el.type === 'url' && /^[^\s:/]+\.\S+$/.test(el.value)) el.value = 'https://' + el.value; if (el.value && el.validity && !el.validity.valid) setErrs((x) => ({ ...x, [el.name]: wrong(el) })) }
  const again = () => { box.current.querySelector('.mform-done').hidden = true; setSent(false); go(0) }
  const field = (f, big) => <Field key={f.name} f={f} big={big} error={errs[f.name]} id={id + f.name} />
  return <form ref={box} className="mform" data-form={form} aria-label={label} hidden={hidden} noValidate onSubmitCapture={submit} onInput={input} onBlur={leave} onKeyDown={enter}>
    <div className={'ask-steps' + (at === last ? ' last' : '')} hidden={sent}>
      <div className="steps-line" role="progressbar" aria-label="Questions" aria-valuemin="1" aria-valuemax={last + 1} aria-valuenow={at + 1} aria-valuetext={`Question ${at + 1} of ${last + 1}`}>{steps.map((q, i) => <i key={i} className={i <= at ? 'on' : undefined} />)}</div>
      {steps.map((q, i) => <div className="step" key={i} hidden={i !== at}>{q.options ? <Choice q={q} /> : q.fields ? <fieldset className={'group' + (q.fields === you ? ' you' : '')}><legend tabIndex="-1"><span>{q.legend}</span></legend><div>{q.fields.map((f) => field(f))}</div></fieldset> : field(q, true)}</div>)}
      <div className="steps-foot"><button type="button" className="btn back" onClick={() => go(at - 1)} hidden={!at}><ArrowLeft size={16} aria-hidden="true" />Back</button><span>{at + 1} of {last + 1}</span>
        <button type="button" className="btn" onClick={onward} hidden={at === last}>Continue<ArrowRight size={16} aria-hidden="true" /></button><button type="submit" className="btn" hidden={at < last}>{button}<ArrowRight size={16} aria-hidden="true" /></button></div>
      <p className="form-note">We’ll only use your details to reply to you.</p></div>
    <div className={'after' + (sent ? ' on' : '')}>{sent && <><Check size={24} strokeWidth={1.6} aria-hidden="true" /><h3 className="sent-title" tabIndex="-1">{thanks}</h3></>}
      <p className="mform-done" role="status" hidden>Thanks, your email app should open with the message ready to send.</p>
      {sent && <><ol>{next.map(([h, p]) => <li key={h}><strong>{h}</strong><span>{p}</span></li>)}</ol><button type="button" className="btn back" onClick={again}>Write another</button></>}</div>
  </form>
}

/* the pop-up: one window that holds every form, site.js shows the right one */
export const Popup = () => <dialog className="modal" id="formModal" aria-labelledby="modalTitle"><div className="modal-inner"><div className="modal-head"><div><h3 id="modalTitle" data-modal-title="" /><p data-modal-sub="" /></div><button className="modal-close" type="button" aria-label="Close" data-modal-close=""><X size={20} aria-hidden="true" /></button></div>{['project', 'contact', 'businessos'].map((f) => <Form key={f} form={f} hidden />)}</div></dialog>
