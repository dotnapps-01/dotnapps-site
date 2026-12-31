import { Mail, Phone, MapPin } from 'lucide-react'
import { PHONE, CALL, WHATSAPP, SocialIcon, Pic } from '../../lib.jsx'
const Curve = ({ right }) => <svg className={right ? 'curve right' : 'curve'} viewBox="0 0 85 64" aria-hidden="true"><rect width="85" height="1" y="-1" /><path d="M50 45C57.3095 56.6952 71.2084 64 85 64V0H0C13.7915 0 26.6905 7.30481 34 19L50 45Z" /></svg>
export default ({ pic = 'lavender-into', second = ['Ask about a product', 'contact'], title = 'Tell us what the spreadsheet can’t do', text = 'Send a short brief. The people who would build it write back.' }) => (
  <><div className="top-space" aria-hidden="true"><div /></div><section className="closing-cta" id="contact" aria-labelledby="closing-title"><Pic name={pic} /><div className="section-inner">
    <div className="notch" aria-hidden="true"><Curve /><div /><Curve right /></div>
    <div className="content"><h2 id="closing-title">{title}</h2><p>{text}</p>
      <div className="actions"><a className="button primary" href="mailto:hello@dotnapps.com" data-modal="project">Start a project</a><a className="button secondary" href="mailto:hello@dotnapps.com" data-modal={second[1]}>{second[0]}</a></div>
      <div className="reviews">{[[Mail, 'hello@dotnapps.com', 'mailto:hello@dotnapps.com'], ...(CALL ? [[Phone, PHONE, CALL]] : [])].map(([Icon, t, h]) => <a key={t} href={h}><span className="badge"><Icon size={13} /></span>{t}</a>)}<a href={WHATSAPP} data-social="whatsapp"><SocialIcon id="whatsapp" />WhatsApp</a><span className="here"><span className="badge"><MapPin size={13} /></span>Bengaluru</span></div>
    </div></div></section></>
)
