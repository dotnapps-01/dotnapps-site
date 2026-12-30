import { Building2, ShoppingCart, CalendarCheck, MessageCircle, Phone, BellRing, Globe } from 'lucide-react'

/* Orkha's logo: eight dots, one for each app. Seven are joined and the eighth is coming in. */
export const OrkhaMark = ({ size, strokeWidth, ...p }) => <svg viewBox="0 0 256 256" className="orkha-mark" fill="currentColor" {...p}><path fillRule="evenodd" d="M207.8 104A33 33 0 0 1 200.2 166.4A33 33 0 0 1 154.4 212.2A33 33 0 0 1 89.6 212.2A33 33 0 0 1 43.8 166.4A33 33 0 0 1 43.8 101.6A33 33 0 0 1 89.6 55.8A33 33 0 0 1 152 48.2A43 43 0 0 0 207.8 104ZM92 134a30 30 0 1 0 60 0a30 30 0 1 0 -60 0Z" /><circle cx="192" cy="64" r="30" /></svg>

/* everything we make and sell, in the order it is shown. The ids of the last seven are the ones in pages.json */
export const products = [
  { id: 'orkha', name: 'Orkha', kind: 'Business OS', text: 'Eight apps on one login, from the first enquiry to the accounts.', color: '#171717', icon: OrkhaMark },
  { id: 'rm-real-estate-suite', name: 'Real Estate Suite', kind: 'Developers', text: 'Plot maps, bookings, payments and customer follow-up.', color: '#0B7A85', icon: Building2 },
  { id: 'rm-online-store', name: 'Online Store', kind: 'Shops', text: 'Payments, orders and stock in one dashboard.', color: '#B35300', icon: ShoppingCart },
  { id: 'rm-online-booking', name: 'Online Booking', kind: 'Appointments', text: 'Customers book and pay at any hour.', color: '#4B48C8', icon: CalendarCheck },
  { id: 'rm-whatsapp-ai', name: 'WhatsApp AI', kind: 'Messages', text: 'Answers customers on your own number.', color: '#1D7F3C', icon: MessageCircle },
  { id: 'rm-voice-ai', name: 'Voice AI', kind: 'Calls', text: 'Answers calls and books the visit.', color: '#C2185B', icon: Phone },
  { id: 'rm-lead-follow-up', name: 'Lead Follow-up', kind: 'Sales', text: 'Every lead gets a reply and a reminder.', color: '#8E3BBD', icon: BellRing },
  { id: 'rm-website', name: 'Website', kind: 'Online presence', text: 'Fast, with enquiry and booking built in.', color: '#0066CC', icon: Globe },
].map((p) => ({ ...p, href: '/products#' + p.id }))
export const product = (id) => products.find((p) => p.id === id)
export function ProductIcon({ id, size = 16 }) {
  const { color, icon: Icon } = product(id)
  return <span className="app-icon" style={{ '--c': color, '--s': size + 'px' }}><Icon size={size} strokeWidth={2} aria-hidden="true" /></span>
}
