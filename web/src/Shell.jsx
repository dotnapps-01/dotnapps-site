import { useEffect } from 'react'
import './base.css'
import { useArrivals, useSoftJumps } from './motion.jsx'
import Navigation from './sections/navigation/App.jsx'
import './sections/navigation/style.css'
import { Popup } from './forms.jsx'
import Footer from './sections/footer/App.jsx'
import './sections/footer/style.css'

/* forms, search, settings from the admin and visits: loaded once the page is ready */
const later = (src) => { if (document.querySelector(`script[src="${src}"]`)) return; const s = document.createElement('script'); s.src = src; document.body.appendChild(s) }

export default function Shell({ children }) {
  useEffect(() => { later('/site.js') }, [])
  useArrivals()
  useSoftJumps()
  return (
    <>
      <div className="navigation-root"><Navigation /></div>
      <main id="main">{children}</main>
      <div className="footer-root" id="careers"><Footer /></div>
      <Popup />
    </>
  )
}
