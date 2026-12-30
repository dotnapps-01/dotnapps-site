import { renderToString } from 'react-dom/server'
import Home from './App.jsx'
import Products from './pages/Products.jsx'
import Services from './pages/Services.jsx'
import Work from './pages/Work.jsx'
import Contact from './pages/Contact.jsx'
import Careers from './pages/Careers.jsx'
import About from './pages/About.jsx'
export const pages = Object.fromEntries(Object.entries({ index: Home, products: Products, services: Services, work: Work, contact: Contact, careers: Careers, about: About }).map(([name, Page]) => [name, renderToString(<Page />)]))
