import { useEffect, useRef, useState } from 'react'
import data from './data.json'
import { solid } from './app-icons.js'

export const { apps } = data
export const app = (id) => apps.find((a) => a.id === id)
export const rs = (n) => '₹' + n.toLocaleString('en-IN')
/* the number behind every Call button, written the way people read it (+91 …). Empty: no Call button anywhere */
export const PHONE = ''
export const CALL = PHONE && 'tel:' + PHONE.replace(/[^+\d]/g, '')
export const social = CALL ? [...data.social.slice(0, 2), { href: CALL, name: 'Call Dotnapps', svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4.5H6.2A1.7 1.7 0 0 0 4.5 6.3 13.6 13.6 0 0 0 17.7 19.5a1.7 1.7 0 0 0 1.8-1.7V15l-3.7-1.5-1.6 1.9a10.5 10.5 0 0 1-5.6-5.6l1.9-1.6z"/></svg>' }, ...data.social.slice(2)] : data.social

export function AppIcon({ id, size = 16 }) {
  return <span className="app-icon on-pic" style={{ '--pic': `url(/img/orkha/${id}.webp)`, '--s': size + 'px' }}><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d={solid[id]} /></svg></span>
}
export const Logo = (p) => <svg viewBox="26 27.4 48 45.1" aria-hidden="true" {...p}><path fill="currentColor" d="M27 28.4H43.1V43.8H27Z M47.6 28.4H59.3L73 42.1V66.3L67.9 71.5H56.2V42.4H47.6Z M43.1 47.9L27 54.7V67.2L32 71.5H43.1Z" /></svg>

const HUES = ['#0066CC', '#1D7F3C', '#B35300', '#8E3BBD', '#0B7A85', '#C2185B', '#4B48C8']
export const Face = ({ name, i = 0, ...p }) => <span {...p} className={'face ' + (p.className || '')} style={{ '--c': HUES[i % 7], ...p.style }} aria-hidden="true">{name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>

/* the pause button in the hero stops everything that moves by itself */
export const pauseAll = (on) => { document.documentElement.classList.toggle('paused', on); dispatchEvent(new Event('dn:pause')) }
export const usePaused = () => {
  const [paused, set] = useState(false)
  useEffect(() => { const f = () => set(document.documentElement.classList.contains('paused')); f(); addEventListener('dn:pause', f); return () => removeEventListener('dn:pause', f) }, [])
  return paused
}
export const useStill = () => {
  const [still, set] = useState(false), paused = usePaused()
  useEffect(() => { const m = matchMedia('(prefers-reduced-motion: reduce)'), f = () => set(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  return still || paused
}
export function useSeen(ref) {
  const [seen, set] = useState(false)
  useEffect(() => { const o = new IntersectionObserver(([e]) => set(e.isIntersecting)); o.observe(ref.current); return () => o.disconnect() }, [ref])
  return seen
}
/* on phones a desktop screen `wide` px across is shrunk to fit: this writes how much into --z */
export function useFit(ref, wide) {
  const [phone, set] = useState(false)
  useEffect(() => {
    const el = ref.current, q = matchMedia('(max-width: 767px)'), f = () => { set(q.matches); if (q.matches && el.clientWidth) el.style.setProperty('--z', el.clientWidth / wide); else if (!q.matches) el.style.removeProperty('--z') }
    const o = new ResizeObserver(() => requestAnimationFrame(f)); o.observe(el); f(); q.addEventListener('change', f)
    return () => { o.disconnect(); q.removeEventListener('change', f) }
  }, [ref, wide])
  return phone
}
/* counts up every `ms` while `on` */
export function useTick(on, ms) {
  const [n, set] = useState(0)
  useEffect(() => { if (!on) return; const t = setInterval(() => set((x) => x + 1), ms); return () => clearInterval(t) }, [on, ms])
  return n
}

/* a picture from the brand tool (brand/try), named scene-style; it loads when somebody scrolls near it */
export const Pic = ({ name }) => <img className="pic" src={`/img/scenes/${name}.webp`} alt="" loading="lazy" decoding="async" />

/* A heading, a stage and three tabs that take turns until somebody picks one. Four sections use it. */
export function Showcase({ id, icon, eyebrow, title, text, cta, accent, pic, tabs }) {
  const [at, setAt] = useState(0), [auto, setAuto] = useState(true), [hold, setHold] = useState(false)
  const show = useRef(null), btns = useRef([]), seen = useSeen(show), still = useStill(), plays = auto && !still
  const pick = (i) => { setAt(i); setAuto(false) }
  const key = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (at + d + tabs.length) % tabs.length; pick(n); btns.current[n].focus() } }
  return (
    <section className="sc" id={id} style={{ '--accent': accent }}><div className="sc-frame">
      <header className="sc-intro"><p className="sc-eye">{icon}{eyebrow}</p><h2>{title}</h2><p className="sc-text">{text}</p>{cta}</header>
      <div className="sc-show" ref={show} onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)}>
        <div className="sc-stage"><Pic name={pic} />{tabs.map((t, i) => <div key={t.title} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} inert={i !== at} className={'sc-panel' + (i === at ? ' on' : '')} style={{ '--dir': Math.sign(i - at) }}>{t.panel(i === at && seen && !still)}</div>)}</div>
        <div className="sc-tabs" style={{ '--n': tabs.length }} role="tablist" aria-label={eyebrow}>{tabs.map((t, i) => (
          <div className={'sc-tab' + (i === at ? ' on' : '')} key={t.title} role="presentation">
            {/* the line is the clock: full means the next one. It waits where it is under the mouse or off the screen. */}
            <i className="sc-track"><b key={at} className={i === at ? (plays ? 'run' : 'full') : ''} style={plays && (!seen || hold) ? { animationPlayState: 'paused' } : undefined} onAnimationEnd={() => setAt((at + 1) % tabs.length)} /></i>
            <button type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === at} tabIndex={i === at ? 0 : -1} ref={(el) => { btns.current[i] = el }} onClick={() => pick(i)} onKeyDown={key}><t.icon size={16} strokeWidth={1.75} aria-hidden="true" /><strong>{t.title}</strong><span>{t.text}</span></button>
            {t.href && <a href={t.href}>{t.link || 'Learn more'}<em aria-hidden="true">›</em></a>}
          </div>))}</div>
      </div>
    </div></section>
  )
}

/* One line in large type on a dotted field, with who it is about on the right. */
export function Strip({ id, children, mark, name, role, img, link }) {
  return (
    <section className="strip" id={id}><div className="strip-frame"><div className="strip-in">
      <div><p className="strip-q">{children}</p>{link}</div>
      <div className="strip-by"><span className="strip-mark">{mark}</span><b>{name}</b><small>{role}</small>{img}</div>
    </div></div></section>
  )
}
