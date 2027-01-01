import { Building2, ShoppingCart, CalendarCheck, MessageCircle, Phone, BellRing, Globe } from 'lucide-react'

/* Orkha's logo, the same as in the app: four shapes that make one O */
export const OrkhaMark = ({ size, strokeWidth, ...p }) => <svg viewBox="22 22 212 212" className="orkha-mark" fill="currentColor" {...p}><path fillRule="evenodd" d="M133.5 76.6C134.1 84.2 141.0 84.5 146.6 87.0C150.7 88.9 154.5 91.4 157.9 94.3C163.1 99.0 167.2 104.9 169.8 111.4C170.8 113.7 171.1 116.4 172.5 118.4C173.3 119.7 174.4 120.7 175.8 121.4C177.2 122.2 178.5 122.3 180.1 122.5C182.9 122.8 224.1 122.6 225.1 122.2C227.6 121.5 229.6 120.1 230.9 117.8C231.4 116.9 231.7 116.0 231.9 115.0C232.5 111.8 232.0 107.7 232.0 104.5C232.0 95.9 232.0 87.4 232.0 78.9C232.0 67.9 232.0 56.9 232.0 45.9C232.0 42.1 232.4 35.8 232.0 32.4C231.8 31.3 231.7 30.5 231.3 29.5C229.9 26.5 227.5 24.9 224.5 24.1C223.8 23.9 143.6 23.7 141.9 24.0C139.3 24.6 137.1 25.3 135.4 27.4C134.5 28.7 134.0 30.0 133.6 31.5C133.1 33.8 133.5 36.6 133.5 39.0C133.5 44.0 133.5 49.0 133.5 54.0C133.5 59.0 133.5 64.1 133.5 69.1C133.5 71.5 133.3 74.1 133.5 76.6ZM24.3 115.4C24.4 123.0 31.3 122.5 36.7 122.5C42.2 122.5 77.8 123.1 80.1 122.0C81.6 121.3 82.6 120.5 83.5 119.1C84.8 117.2 85.1 114.2 85.9 112.0C89.5 102.7 96.2 94.6 104.8 89.4C107.4 87.9 110.1 86.7 112.9 85.6C114.7 84.9 117.0 84.8 118.7 83.8C120.0 82.9 121.0 82.1 121.8 80.6C122.3 79.6 122.4 78.9 122.5 77.7C122.8 75.7 122.7 32.0 122.5 31.2C121.9 28.4 121.6 26.6 118.8 25.1C115.3 23.1 105.1 25.5 101.1 26.4C66.9 34.0 38.8 59.9 28.4 93.3C26.5 99.5 24.2 108.9 24.3 115.4ZM84.1 138.0C82.3 132.8 75.5 133.3 71.0 133.6C28.9 135.5 8.6 186.4 37.7 216.8C44.3 223.7 52.9 228.6 62.2 230.7C76.9 234.1 92.8 230.4 104.5 220.8C115.8 211.5 122.5 197.3 122.5 182.6C122.5 179.9 122.7 176.2 120.9 173.9C119.2 171.8 116.6 171.7 114.2 170.8C101.3 166.0 91.8 158.2 86.4 145.2C85.4 142.8 85.0 140.4 84.1 138.0ZM141.1 171.1C138.5 172.2 137.5 174.3 137.3 177.0C137.1 179.5 141.5 188.3 142.9 190.8C157.2 217.3 186.3 233.6 216.3 231.9C219.3 231.7 225.6 231.5 228.1 229.9C229.2 229.2 229.4 228.7 230.1 227.7C231.6 225.5 232.0 215.8 232.0 212.9C232.3 182.8 214.8 154.5 187.8 141.4C185.4 140.2 179.0 137.0 176.5 137.3C174.2 137.6 173.0 138.4 171.5 140.2C171.0 140.8 168.8 147.0 168.1 148.5C163.7 157.0 156.6 164.0 148.1 168.3C145.8 169.4 143.4 170.1 141.1 171.1Z" /></svg>

/* Klip's logo: two clips hooked together */
export const KlipMark = (p) => <svg viewBox="-16 -16 288 288" fill="currentColor" aria-hidden="true" {...p}><path fillRule="evenodd" d="M61 160L61 73A39 39 0 0 1 100 34A39 39 0 0 1 139 73L139 186A17 17 0 0 0 173 186L173 73A73 73 0 0 0 100 0A73 73 0 0 0 27 73L27 160A17 17 0 0 0 61 160ZM195 96L195 183A39 39 0 0 1 156 222A39 39 0 0 1 117 183L117 70A17 17 0 0 0 83 70L83 183A73 73 0 0 0 156 256A73 73 0 0 0 229 183L229 96A17 17 0 0 0 195 96Z" /></svg>

const link = (p) => ({ ...p, href: '/products#' + p.id })
/* our own products: SaaS, made and run by us. `site` is the app's own address: once it is filled in, the product's button on /products opens it */
export const products = [
  { id: 'orkha', name: 'Orkha', kind: 'Business OS', text: 'Nine apps on one login, set up for your kind of business.', color: '#171717', pic: 'logo', icon: OrkhaMark },
  { id: 'insola', name: 'Insola', kind: 'Solar companies', text: 'Surveys, roof design, projects and service for a solar company.', logo: true, site: '' },
  { id: 'skanor', name: 'Skanor', kind: 'QR codes', text: 'Reviews, leads and repeat visits from one QR code.', logo: true, site: '' },
  { id: 'klip', name: 'Klip', kind: 'File tools', text: '63 free tools for PDFs, pictures and documents.', logo: true, site: 'https://klip.dotnapps.com/' },
].map(link)
/* made for clients, one business at a time. The ids are the ones in pages.json */
export const builds = [
  { id: 'rm-real-estate-suite', name: 'Real Estate Suite', kind: 'Developers', text: 'Plot maps, bookings, payments and customer follow-up.', color: '#0B7A85', icon: Building2 },
  { id: 'rm-online-store', name: 'Online Store', kind: 'Shops', text: 'Payments, orders and stock in one dashboard.', color: '#B35300', icon: ShoppingCart },
  { id: 'rm-online-booking', name: 'Online Booking', kind: 'Appointments', text: 'Customers book and pay at any hour.', color: '#4B48C8', icon: CalendarCheck },
  { id: 'rm-whatsapp-ai', name: 'WhatsApp AI', kind: 'Messages', text: 'Answers customers on your own number.', color: '#1D7F3C', icon: MessageCircle },
  { id: 'rm-voice-ai', name: 'Voice AI', kind: 'Calls', text: 'Answers calls and books the visit.', color: '#C2185B', icon: Phone },
  { id: 'rm-lead-follow-up', name: 'Lead Follow-up', kind: 'Sales', text: 'Every lead gets a reply and a reminder.', color: '#8E3BBD', icon: BellRing },
  { id: 'rm-website', name: 'Website', kind: 'Online presence', text: 'Fast, with enquiry and booking built in.', color: '#0066CC', icon: Globe },
].map(link)
export const product = (id) => [...products, ...builds].find((p) => p.id === id)
export function ProductIcon({ id, size = 16 }) {
  const { color, pic, icon: Icon, logo } = product(id)
  if (logo) return <span className="app-icon" style={{ '--s': size + 'px', background: `url(/img/products/${id}.webp) center / cover` }} />
  return <span className={'app-icon' + (pic ? ' on-pic' : '')} style={{ '--c': color, '--pic': pic && `url(/img/orkha/${pic}.webp)`, '--s': size + 'px' }}><Icon size={size} strokeWidth={2} aria-hidden="true" /></span>
}
