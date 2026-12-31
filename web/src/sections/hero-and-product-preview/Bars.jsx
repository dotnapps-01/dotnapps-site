import { useEffect, useRef } from 'react'
import { Pause, Play } from 'lucide-react'
import { pauseAll, usePaused, useSeen, useStill } from '../../lib.jsx'

/* Soft grey bars hanging from the top edge, in patches that drift while the bars grow and shrink. Drops of darker grey run down a third of them. They are thinner behind the words in the middle. */
const COL = 7, ROW = 12
const rand = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s) }
const ease = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j); return mix(mix(rand(i, j), rand(i + 1, j), u), mix(rand(i, j + 1), rand(i + 1, j + 1), u), v) }

/* one for the whole site, on Home's product screens: it stops everything that moves by itself */
export function PauseButton() {
  const paused = usePaused(), Icon = paused ? Play : Pause, label = paused ? 'Start the movement' : 'Stop the movement'
  return <button type="button" className="hold" aria-label={label} title={label} onClick={() => pauseAll(!paused)}><Icon size={13} fill="currentColor" strokeWidth={1.5} aria-hidden="true" /></button>
}

/* `rest`: a page without the button. Its bars slow down and stand still within five seconds */
export default function Bars({ rest }) {
  const box = useRef(null), time = useRef(0), seen = useSeen(box), still = useStill()
  useEffect(() => {
    const c = box.current, g = c.getContext('2d')
    const draw = () => {
      const w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio), t = time.current, soft = w < 768 ? 1 : .5 /* a wide screen shows many more bars, so each is lighter */
      if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d) }
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h)
      for (let i = 0; i * COL < w; i++) {
        const calm = 1 - .55 * Math.exp(-(((i * COL - w / 2) / (w * .2)) ** 2))
        /* where this bar's drop is now; each has its own pace and start */
        const drop = rand(i, 7) < .34 ? ((t / (3.5 + rand(i, 8) * 4) + rand(i, 9)) % 1) * (h + 170) : -1
        for (let j = 0; j * ROW < h; j++) {
          const y = j * ROW, past = drop - y, wet = past < 0 || past > 170 ? 0 : past < 26 ? past / 26 : 1 - (past - 26) / 144
          const v = Math.min(1, Math.max(0, (noise(i * .07 + t * .05, j * .11 - t * .12) * .74 + noise(i * .7 + 40, j * .22 - t * .34) * .26 - .53) * 5) + wet * .75) * (1 - y / h) ** 1.2 * calm
          if (v < .04) continue
          g.fillStyle = `rgba(23,23,23,${(.025 + v * .1) * soft})`; const bar = 1 + v * 3.2; g.fillRect(i * COL - bar / 2, y, bar, ROW)
        }
      }
      c.style.opacity = 1
    }
    draw()
    const size = new ResizeObserver(draw); size.observe(c)
    let id, last = 0, left = 4.8
    /* 30 pictures a second is plenty for something this slow */
    const run = (now) => {
      if (rest && left <= 0) return
      id = requestAnimationFrame(run); if (now - last < 32) return
      const s = Math.min(.1, (now - last) / 1000); left -= s; time.current += s * (rest ? Math.min(1, Math.max(0, left / 2)) : 1); last = now; draw()
    }
    if (seen && !still) id = requestAnimationFrame(run)
    return () => { cancelAnimationFrame(id); size.disconnect() }
  }, [seen, still, rest])
  return <canvas className="bars" ref={box} aria-hidden="true" />
}
