import { useEffect, useRef, useState } from 'react'
import { MousePointer2, Check } from 'lucide-react'
import { useFit, useSeen, useStill } from '../lib.jsx'
import '../orkha/style.css'
import './style.css'

/* The window around a small working copy of an app. It plays by itself, by pressing the buttons named in `story` (their data-k) one after another,
   until somebody points at it, touches it or tabs into it. On phones it is too small to press, so it only plays. `on` is false while another tab is open. */
export default function Demo({ app: App, name, look, story, on = true }) {
  const box = useRef(null), seen = useSeen(box), still = useStill(), phone = useFit(box, 1030)
  const [play, setPlay] = useState(true), [i, setI] = useState(0), [round, setRound] = useState(0), [ptr, setPtr] = useState(null), [toast, setToast] = useState(null), run = play && on && seen && !still
  const stop = () => { if (!phone) setPlay(false) }, reset = () => { setRound((x) => x + 1); setI(0); setToast(null) }, say = (t) => setToast({ t })
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3600); return () => clearTimeout(t) }, [toast])
  useEffect(() => {
    if (!run) { setPtr(null); return }
    if (i === story.length) { const t = setTimeout(reset, 3600); return () => clearTimeout(t) }
    /* looked for again each time: a button may only come once the step before has finished */
    const find = () => box.current.querySelector(`[data-k="${story[i]}"]`), el = find(), main = el?.closest('.dm-main')
    if (main) { const r = el.getBoundingClientRect(), m = main.getBoundingClientRect(), k = main.offsetWidth / m.width; if (r.top < m.top + 60 / k || r.bottom > m.bottom - 60 / k) main.scrollBy({ top: (r.top - m.top) * k - main.clientHeight / 2, behavior: 'smooth' }) }
    const t1 = setTimeout(() => { const el = find(); if (!el) return setPtr(null); const r = el.getBoundingClientRect(), b = box.current.getBoundingClientRect(); setPtr({ x: r.left - b.left + r.width * .6, y: r.top - b.top + r.height * .6 }) }, i ? 1300 : 1900)
    const t2 = setTimeout(() => { find()?.click(); setI(i + 1) }, i ? 2500 : 3200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [run, i, round, story])
  return (
    <div className={'ok dm ' + look} ref={box} role="group" aria-label={name + ', a small working copy'} onPointerEnter={stop} onPointerDown={stop} onFocus={stop}>
      <div className="ok-stagebox" inert={phone}><div className="ok-win"><App key={round} say={say} /><div className="ok-say" aria-live={run ? 'off' : 'polite'}>{toast && <div className="ok-toast"><Check size={16} aria-hidden="true" /><span>{toast.t}</span></div>}</div></div></div>
      <div className="ok-status"><p>{phone ? 'Open this on a computer to try it.' : run ? 'Playing by itself. Touch it to take over.' : <>It works, so press anything.<span> Nothing is saved.</span></>}</p>{!run && !phone && <><button type="button" onClick={reset}>Reset</button>{!still && <button type="button" onClick={() => { reset(); setPlay(true) }}>Play</button>}</>}</div>
      {ptr && <span className="ok-ptr" style={{ transform: `translate(${ptr.x}px,${ptr.y}px)` }} aria-hidden="true"><MousePointer2 size={22} fill="#171717" stroke="#fff" strokeWidth={1.5} /></span>}
    </div>
  )
}

/* a line through the numbers, and the ground under it; 600 by 200 */
export const line = (v, max) => v.map((n, i) => `${i ? 'L' : 'M'}${(i * 600 / (v.length - 1)).toFixed(1)} ${(196 - n / max * 184).toFixed(1)}`).join('')
