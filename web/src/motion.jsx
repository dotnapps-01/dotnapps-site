import { useEffect, useRef } from 'react'
import { useSeen, useStill } from './lib.jsx'

/* Streaks of colour that run along the background grid, one after another. `runs` is a list of [points, colour, turn, box]:
   the points are corners on the grid, `turn` is the place in the round of `of` turns, and `box` the corner of a grid box that lights up as the line sets off. */
const GAP = 1.5
const round = (of) => of * GAP + 's'
function trace(pts, r = 12) {
  let d = `M${pts[0]}`, len = 0
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], next = pts[i + 1], sx = Math.sign(bx - ax), sy = Math.sign(by - ay)
    len += Math.abs(bx - ax) + Math.abs(by - ay)
    d += next ? `L${bx - sx * r} ${by - sy * r}Q${bx} ${by} ${bx + Math.sign(next[0] - bx) * r} ${by + Math.sign(next[1] - by) * r}` : `L${bx} ${by}`
  }
  return [d, len]
}
export function Streaks({ runs, of, className = '', ...svg }) {
  const box = useRef(null), seen = useSeen(box), still = useStill()
  return <svg ref={box} className={'streaks ' + className} aria-hidden="true" fill="none" style={{ '--round': round(of) }} {...svg}>{seen && !still && runs.map(([pts, color, turn, cell], i) => { const [d, len] = trace(pts); return (
    <g key={i} stroke={color} style={{ '--at': turn * GAP + 's', '--len': len + 'px' }}>{cell && <rect x={cell[0]} y={cell[1]} width="60" height="60" fill={color} stroke="none" className="cell" />}<path d={d} pathLength={len} className="tail" /><path d={d} pathLength={len} className="head" /></g>) })}</svg>
}

/* Things come in as the reader reaches them. Nothing is hidden beforehand, so the page is complete without this. */
const RISE = '.sc-intro > *, .sc-tab, .strip-in > *, .customer-copy > *, .integrations .copy > *, .fact, .changelog .intro > *, .releases > li, .closing-cta .content > *, .proof-grid > * > *, .pg-head > *, .tiles3 > li > *, .app-copy > *'
const GROW = '.sc-stage, .app-shot, .integrations .logo-tile'
export function useArrivals() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return
    let first = true
    const calm = () => document.documentElement.classList.contains('paused') || matchMedia('(prefers-reduced-motion: reduce)').matches
    const o = new IntersectionObserver((list) => {
      const now = list.filter((e) => e.isIntersecting)
      now.forEach((e) => o.unobserve(e.target))
      /* what is on the screen when the page opens, or comes in from above, is left alone */
      if (!first && !calm()) now.filter((e) => e.boundingClientRect.top > innerHeight * .4).forEach(({ target: el }, i) => {
        const grow = el.matches(GROW)
        el.animate(grow ? [{ opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' }] : [{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 1300, delay: Math.min(i, 8) * 70, easing: 'cubic-bezier(.25, .6, .3, 1)', fill: 'backwards' })
      })
      first = false
    })
    /* things that only show under the mouse stay hidden */
    document.querySelectorAll(RISE + ',' + GROW).forEach((el) => getComputedStyle(el).opacity !== '0' && o.observe(el))
    return () => o.disconnect()
  }, [])
}

/* A link to another page fades this one. A link to a place on the same page: a near one scrolls there, a far one fades there. Scrolling past ten screens in half a second feels like a rush. */
export function useSoftJumps() {
  useEffect(() => {
    const root = document.documentElement, stay = () => root.classList.remove('leaving')
    let back
    const jump = (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.dataset.modal || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const to = new URL(a.href), here = to.origin + to.pathname === location.origin + location.pathname, el = here && document.getElementById(to.hash.slice(1))
      /* another page: this one starts to fade at once, so nothing stands still while the next one loads */
      if (!here && to.origin === location.origin && !a.target) { root.classList.add('leaving'); clearTimeout(back); back = setTimeout(stay, 4000) }
      if (!el) return
      const far = Math.abs(el.getBoundingClientRect().top) > innerHeight * 1.5
      root.style.scrollBehavior = far ? 'auto' : 'smooth'
      if (far && document.startViewTransition) { e.preventDefault(); document.startViewTransition(() => { location.hash = to.hash }) }
    }
    document.addEventListener('click', jump); addEventListener('pageshow', stay)
    return () => { clearTimeout(back); document.removeEventListener('click', jump); removeEventListener('pageshow', stay) }
  }, [])
}
