import Shell from './Shell.jsx'
import HeroAndProductPreview from './sections/hero-and-product-preview/App.jsx'
import './sections/hero-and-product-preview/style.css'
import CustomerLogos from './sections/customer-logos/App.jsx'
import './sections/customer-logos/style.css'
import MarketingOutcomesManifesto from './sections/marketing-outcomes-manifesto/App.jsx'
import './sections/marketing-outcomes-manifesto/style.css'
import DubLinks from './sections/dub-links/App.jsx'
import './sections/dub-links/style.css'
import DubLinksTestimonial from './sections/dub-links-testimonial/App.jsx'
import ReadyMade from './sections/ready-made/App.jsx'
import './sections/ready-made/style.css'
import PerplexityTestimonial from './sections/perplexity-testimonial/App.jsx'
import Integrations from './sections/integrations/App.jsx'
import './sections/integrations/style.css'
import FramerTestimonial from './sections/framer-testimonial/App.jsx'
import BuiltToScale from './sections/built-to-scale/App.jsx'
import './sections/built-to-scale/style.css'
import DubApi from './sections/dub-api/App.jsx'
import './sections/dub-api/style.css'
import WhopTestimonial from './sections/whop-testimonial/App.jsx'
import CustomerStories from './sections/customer-stories/App.jsx'
import './sections/customer-stories/style.css'
import CustomerProofGrid from './sections/customer-proof-grid/App.jsx'
import './sections/customer-proof-grid/style.css'
import Changelog from './sections/changelog/App.jsx'
import './sections/changelog/style.css'
import ClosingCallToAction from './sections/closing-call-to-action/App.jsx'
import './sections/closing-call-to-action/style.css'


export default function App() {
  return (
    <Shell>
      <div className="hero-and-product-preview-root"><HeroAndProductPreview /></div>
      <div className="customer-logos-root"><CustomerLogos /></div>
      <div className="marketing-outcomes-manifesto-root"><MarketingOutcomesManifesto /></div>
      <div className="ready-made-root"><ReadyMade /></div>
      <div className="perplexity-testimonial-root"><PerplexityTestimonial /></div>
      <div className="dub-links-root"><DubLinks /></div>
      <div className="integrations-root"><Integrations /></div>
      <div className="framer-testimonial-root"><FramerTestimonial /></div>
      <div className="dub-api-root" id="hire"><DubApi /></div>
      <div className="dub-links-testimonial-root"><DubLinksTestimonial /></div>
      <div className="customer-stories-root"><CustomerStories /></div>
      <div className="customer-proof-grid-root"><CustomerProofGrid /></div>
      <div className="whop-testimonial-root"><WhopTestimonial /></div>
      <div className="built-to-scale-root"><BuiltToScale /></div>
      <div className="changelog-root"><Changelog /></div>
      <div className="closing-call-to-action-root" id="faq"><ClosingCallToAction /></div>
    </Shell>
  )
}
