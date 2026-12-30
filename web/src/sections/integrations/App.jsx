import { apps, AppIcon, Pic } from '../../lib.jsx'
import { ProductIcon } from '../../products.jsx'
import { Streaks } from '../../motion.jsx'
/* all inside the page's lines (0 to 1080), around the logo at 719, 179 */
const at = [[959, 299], [539, 239], [599, 119], [659, 359], [719, 59], [779, 299], [839, 239], [899, 119], [899, 359]]
const empty = [[479, 119], [539, 359], [599, 299], [839, 59], [959, 179]]
/* each app's colour runs along the grid to the middle, one app after another */
const runs = apps.map((a, i) => { const [x, y] = at[i].map((n) => n + 30.5), cy = 209.5, mid = x < 749 ? 689.5 : x > 751 ? 809.5 : x; return [x === mid || y === cy ? [[x, y], [749.5, y === cy ? cy : y], [749.5, cy]].filter((p, k, l) => !k || p.join() !== l[k - 1].join()) : [[x, y], [mid, y], [mid, cy], [749.5, cy]], a.color, i] })
export default () => (
  <section className="integrations" aria-labelledby="together"><div className="section-inner"><Pic name="sky-into" />
    <div className="graphic"><div className="grid-plane">
      <svg className="grid-lines" width="100%" height="100%" aria-hidden="true"><defs><pattern id="app-grid" x="-1" y="-1" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="currentColor" /></pattern></defs><rect width="100%" height="100%" fill="url(#app-grid)" /></svg>
      <Streaks runs={runs} of={apps.length} width="1600" height="480" /><div className="tiles">{apps.map((a, i) => <a key={a.id} className="tile logo-tile" href={'/products#' + a.id} aria-label={a.name} title={a.name} style={{ left: at[i][0], top: at[i][1] }}><AppIcon id={a.id} size={61} /></a>)}<div className="tile logo-tile" style={{ left: 719, top: 179 }}><ProductIcon id="orkha" size={61} /></div>{empty.map(([x, y]) => <div key={x + '-' + y} className="tile empty-tile" aria-hidden="true" style={{ left: x, top: y }}><div className="tile-border" /></div>)}</div>
    </div></div>
    <div className="copy"><h2 id="together">Nine apps that know each other</h2><p>In Orkha, win a deal and Invoice has the customer. Run payroll and Books has the entry. Nobody types it twice.</p><div className="cta-row"><a className="explore" href="/products#connected">See how they connect</a></div></div>
    <div className="mobile-spacer" />
  </div></section>
)
