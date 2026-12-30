import { useCallback, useState } from 'react'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import EnquiryModal from '../components/EnquiryModal'
import CtaBand from '../components/CtaBand'
import { PRODUCT_GROUPS, PRODUCTS, productsByGroup } from '../data'

export default function Products() {
  const [selected, setSelected] = useState(null)
  const [enquiry, setEnquiry] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])
  const closeEnquiry = useCallback(() => setEnquiry(null), [])
  // "Enquire" (on a card or inside the product details) opens the enquiry popup
  // right here with the product pre-filled - the contact page is not left.
  const openEnquiry = useCallback((p) => {
    setSelected(null)
    setEnquiry(p)
  }, [])

  return (
    <>
      <PageHero
        size="md"
        title="Our Products"
        text="A comprehensive range of marking, coding and packaging machinery for SOHO, SME, MSME, Corporate and Government organizations."
      />

      <div className="container chip-nav-wrap">
        <nav className="chip-nav" aria-label="Product categories">
          {PRODUCT_GROUPS.map((g) => (
            <a key={g.id} href={'#/products/' + g.id} className="chip">
              {g.title}
            </a>
          ))}
        </nav>
      </div>

      {PRODUCT_GROUPS.map((g) => {
        const items = productsByGroup(g.id)
        return (
          <section key={g.id} className={'section' + (g.tint ? ' section--tint' : '')} id={g.id}>
            <div className="container">
              <SectionHead title={g.title} text={g.text} />
              <div className={'grid grid--' + g.cols}>
                {items.map((p, i) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    delay={(i % g.cols) * 0.1}
                    onSelect={setSelected}
                    onEnquire={openEnquiry}
                  />
                ))}
              </div>
              <p className="group-count">
                {items.length} {items.length === 1 ? 'product' : 'products'} in this category &middot; click a card for full
                details
              </p>
            </div>
          </section>
        )
      })}

      <section className="section">
        <div className="container">
          <CtaBand
            title="Need a Quote?"
            text={`Contact us for pricing, specifications and bulk orders — ${PRODUCTS.length} machines in our catalogue.`}
            primary={{ label: 'Contact Us', href: '#/contact' }}
          />
        </div>
      </section>

      <ProductModal product={selected} onClose={closeModal} onEnquire={openEnquiry} />
      <EnquiryModal product={enquiry} onClose={closeEnquiry} />
    </>
  )
}
