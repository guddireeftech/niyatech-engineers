import { useCallback, useState } from 'react'
import HeroSlider from '../components/HeroSlider'
import SectionHead from '../components/SectionHead'
import ProductCard from '../components/ProductCard'
import HScrollGallery from '../components/HScrollGallery'
import ProductModal from '../components/ProductModal'
import EnquiryModal from '../components/EnquiryModal'
import Lightbox from '../components/Lightbox'
import CtaBand from '../components/CtaBand'
import { CATEGORIES, MARKETPLACES, GALLERY_TEASER, getProduct } from '../data'

const FEATURED = ['f580', 'nt1000', 'band-sealer'].map(getProduct).filter(Boolean)

const WHO_WE_ARE = [
  {
    icon: '🛠️',
    title: 'Customisation',
    fx: 'slide-left',
    delay: '0s',
    text: "Apart from our products on display, we study customer's requirements and devise best packing methods in the allotted budget.",
  },
  {
    icon: '⚙️',
    title: 'AMC',
    fx: 'slide-right',
    delay: '0.1s',
    text: "For our AMC customers we keep all the necessary spares at any given time. Customer's requirements will be fulfilled on top priority.",
  },
  {
    icon: '🛡️',
    title: 'Warranty',
    fx: 'zoom',
    delay: '0.2s',
    text: 'We pride on providing quality service that meets corporate standards. We have experience in the manufacturing, installation and service.',
  },
]

const TRUST = ['Manufacturer', 'Wholesaler', 'Distributor']

export default function Home() {
  const [product, setProduct] = useState(null)
  const [enquiry, setEnquiry] = useState(null)
  const [lightbox, setLightbox] = useState(null)
  const closeProduct = useCallback(() => setProduct(null), [])
  const closeEnquiry = useCallback(() => setEnquiry(null), [])
  const closeLightbox = useCallback(() => setLightbox(null), [])
  // "Enquire" (on a card or inside the product details) opens the enquiry popup
  // right here with the product pre-filled - the contact page is not left.
  const openEnquiry = useCallback((p) => {
    setProduct(null)
    setEnquiry(p)
  }, [])

  return (
    <>
      {/* ============ HERO ============ */}
      <HeroSlider>
        <div className="hero-content" data-fx="parallax" data-fx-speed="0.16">
          <div className="hero-content-inner" data-fx="reveal" data-fx-delay="0.15s">
            <h1>A LEADING NAME IN MARKING &amp; CODING INDUSTRY</h1>
            <p>AS A MANUFACTURER OF AUTOMATIC STRAPPING MACHINES, CONTINUOUS SEALING MACHINE AND MORE..</p>
            <div className="hero-actions">
              <a href="#/products" className="btn btn--primary">
                Explore Products
              </a>
              <a href="#/contact" className="btn btn--ghost">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </HeroSlider>

      {/* ============ TRUST BAR ============ */}
      <div className="trust-bar">
        <div className="container">
          {TRUST.map((t) => (
            <div className="trust-item" key={t}>
              <span className="dot"></span>
              {t}
            </div>
          ))}
        </div>
      </div>

      {/* ============ WHO WE ARE ============ */}
      <section className="section section--tint" id="about">
        <div className="container">
          <SectionHead
            title="Who We Are"
            text="We at Niyatech Engineers are committed to provide best quality product and services to our customers."
          />
          <div className="grid grid--3">
            {WHO_WE_ARE.map((c) => (
              <div className="card" key={c.title} data-fx={c.fx} data-fx-delay={c.delay}>
                <div className="icon-badge">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRODUCT CATEGORIES ============ */}
      <section className="section" id="categories">
        <div className="container">
          <SectionHead
            title="Product Categories"
            text="Complete range of marking, coding and packaging machinery for SOHO, SME, MSME, Corporate and Government organizations."
          />
          <div className="grid grid--5">
            {CATEGORIES.map((c, i) => (
              <a
                key={c.id}
                href={'#/products/' + c.id}
                className="cat-card"
                data-fx="reveal"
                data-fx-delay={(i * 0.08).toFixed(2) + 's'}
              >
                <div className="icon-badge">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURED PRODUCTS ============ */}
      <section className="section section--tint" id="featured">
        <div className="container">
          <SectionHead title="Featured Products" text="A selection of our most popular machines — click any product to view its details." />
          <div className="grid grid--3">
            {FEATURED.map((p, i) => (
              <ProductCard key={p.id} product={p} delay={i * 0.12} onSelect={setProduct} onEnquire={openEnquiry} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ GALLERY TEASER ============ */}
      <section className="section" id="gallery-teaser">
        <div className="container">
          <SectionHead
            title="Gallery"
            text="A glimpse of our machines in action — drag or swipe through the strip and click any photo to view it full size."
          />
          <HScrollGallery images={GALLERY_TEASER} onSelect={setLightbox} label="Gallery preview" />
          <div className="center-link">
            <a href="#/gallery" className="btn btn--primary">
              View Full Gallery
            </a>
          </div>
        </div>
      </section>

      {/* ============ MARKETPLACES ============ */}
      <section className="section section--tint" id="marketplaces">
        <div className="container">
          <SectionHead
            title="Available on Major Marketplaces"
            text="Buy or list with Niyatech Engineers on leading B2B marketplaces."
          />
          <div className="market-grid">
            {MARKETPLACES.map((m, i) => (
              <a
                key={m.name}
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                className="market-card"
                data-fx="reveal"
                data-fx-delay={(i * 0.1).toFixed(2) + 's'}
              >
                <div className="icon-badge">{m.icon}</div>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section">
        <div className="container">
          <CtaBand
            title="Need a Quote?"
            text="Contact us for pricing, specifications and bulk orders."
            primary={{ label: 'Contact Us', href: '#/contact' }}
          />
        </div>
      </section>

      <ProductModal product={product} onClose={closeProduct} onEnquire={openEnquiry} />
      <EnquiryModal product={enquiry} onClose={closeEnquiry} />
      <Lightbox images={GALLERY_TEASER} index={lightbox} onChange={setLightbox} onClose={closeLightbox} />
    </>
  )
}
