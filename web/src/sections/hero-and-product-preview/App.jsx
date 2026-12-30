import { Fragment, useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useFit, useSeen, useStill } from '../../lib.jsx'
import Orkha from '../../orkha/App.jsx'
import { ProductIcon } from '../../products.jsx'
import Bars, { PauseButton } from './Bars.jsx'
import { screens } from './screens.jsx'
import { LINES, fromAdmin, rows } from './lines.js'

const demos = [
  ['orkha', 'Orkha'],
  ['rm-real-estate-suite', 'Real estate', 'Every plot, who booked it and what they still owe'],
  ['rm-online-store', 'Online store', 'Orders, payments and stock for your own shop'],
  ['rm-online-booking', 'Booking', 'Customers pick a time themselves, and pay when they book'],
]
/* a photo from nature turning into code, behind each product: made with the brand tool (brand/try), every photo is CC0 */
const scenes = ['jelly', 'leaves', 'flamingo', 'anemone']
const Curve = ({ side }) => <svg className={'curve ' + side} viewBox="0 0 85 64" aria-hidden="true"><path d="M50 45C57.3095 56.6952 71.2084 64 85 64V0H0C13.7915 0 26.6905 7.30481 34 19L50 45Z" /></svg>

/* on phones the whole desktop screen is shrunk to fit, like Orkha */
const Fit = ({ children }) => { const box = useRef(null); useFit(box, 760); return <div className="fit" ref={box}>{children}</div> }

/* the heading: one line at a time, its words flipping over every five seconds. It rests under the pointer. */
function Lines() {
  const box = useRef(null), [list, setList] = useState(LINES), [at, setAt] = useState(0), [was, setWas] = useState(-1), [hold, setHold] = useState(false), seen = useSeen(box), still = useStill()
  useEffect(() => {
    const f = (e) => { const l = fromAdmin(e.detail); if (l && JSON.stringify(l) !== JSON.stringify(LINES)) { setList(l); setAt(0); setWas(-1) } }
    addEventListener('dn:config', f); return () => removeEventListener('dn:config', f)
  }, [])
  useEffect(() => {
    if (hold || !seen || still || list.length < 2) return
    const t = setInterval(() => { if (!document.hidden) { setWas(at); setAt((at + 1) % list.length) } }, 5000)
    return () => clearInterval(t)
  }, [at, hold, seen, still, list])
  return <h1 ref={box} onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)}>{list.map((l, i) => { let n = 0, grey = false; return (
    <span key={l.join()} aria-hidden={i !== at} className={'line' + (i === at ? ' on' : i === was ? ' out' : '') + (was < 0 ? ' first' : '')}>{rows(l).map((row, r) => <span className="row" key={r}>{row.map((w) => { const turn = w.grey && !grey && n > 0; grey = w.grey; return <Fragment key={n}>{turn && <br />}<span className={'w' + (w.grey ? ' grey' : '')} style={{ '--i': n++ }}>{w.text}</span>{' '}</Fragment> })}</span>)}</span>) })}</h1>
}

/* the heading, the bars and the product screen move by themselves, so there is a way to stop them */
export default function App() {
  const [tab, setTab] = useState(0), btns = useRef([]), shown = useRef(new Set()); shown.current.add(tab)
  const key = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (tab + d + demos.length) % demos.length; setTab(n); btns.current[n].focus() } }
  return (
    <div className="main">
      <section className="hero"><Bars /><div className="hero-inner"><div className="hero-copy">
        <a className="announcement" href="/services"><span>Services we offer:</span><span>81</span></a>
        <Lines />
        <p>Ready products, services we set up and software we build. One team in Bengaluru.</p>
      </div><div className="actions"><a className="primary" href="/#contact" data-modal="project">Start a project <ArrowRight size={16} aria-hidden="true" /></a></div><p className="under">A short form opens. No account needed.</p><PauseButton /></div></section>
      <section className="product" aria-label="Our products">{scenes.map((s, i) => <i key={s} aria-hidden="true" className={"scene" + (i === tab ? " on" : "")} style={shown.current.has(i) ? { "--pic": `url(/img/scenes/${s}.webp)`, "--pic-s": `url(/img/scenes/${s}-s.webp)` } : undefined} />)}<div className="product-inner">
        <div className="tab-cutout"><Curve side="left" /><div className="tabs" role="tablist" aria-label="Choose a product">{demos.map(([id, name], i) => <button type="button" key={id} role="tab" id={'hero-t' + i} aria-selected={i === tab} aria-controls={'hero-p' + i} tabIndex={i === tab ? 0 : -1} ref={(el) => { btns.current[i] = el }} onClick={() => setTab(i)} onKeyDown={key}><ProductIcon id={id} />{name}</button>)}</div><Curve side="right" /></div>
        <div className="preview"><div className="panels">{demos.map(([id, name, text], i) => { const Screen = screens[id]; return (
          <div key={id} role="tabpanel" id={'hero-p' + i} aria-labelledby={'hero-t' + i} inert={i !== tab} className={'panel ' + (i === tab ? 'active' : '') + (Screen ? '' : ' works')}>
            <div className="frame"><div className="screen">{Screen ? <Fit><Screen /></Fit> : <Orkha />}</div></div>
            {Screen && <div className="caption"><div className="caption-icon"><ProductIcon id={id} size={20} /></div><div className="caption-copy"><strong>{name}</strong><p>{text}<span className="eg"> Example screen</span></p></div><a className="learn" href={'/products#' + id}>Learn more</a></div>}
          </div>) })}</div></div>
      </div></section>
    </div>
  )
}
