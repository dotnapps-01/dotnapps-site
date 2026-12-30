import { startTransition } from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import Page from '../pages/Services.jsx'
const el = document.getElementById('root')
const start = () => startTransition(() => { el.firstElementChild ? hydrateRoot(el, <Page />) : createRoot(el).render(<Page />) })
/* not in the middle of the fade: waking the page up would make it stutter */
window.arriving.then(start)
