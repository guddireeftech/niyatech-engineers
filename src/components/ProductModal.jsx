import { useEffect, useRef } from 'react'
import { CATEGORY_TEXT, asset } from '../data'
import { useModal } from '../lib/useModal'

export default function ProductModal({ product, onClose, onEnquire }) {
  const open = !!product
  useModal(open, onClose)
  const closeRef = useRef(null)

  // move keyboard focus into the dialog when it opens
  useEffect(() => {
    if (open && closeRef.current) closeRef.current.focus()
  }, [open])

  if (!product) return null

  // opens the enquiry popup on this page with the product pre-filled
  const enquire = () => {
    if (typeof onEnquire === 'function') onEnquire(product)
    else window.location.hash = '#/contact'
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal modal--product"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          ref={closeRef}
          className="modal-close"
          aria-label="Close product details"
          onClick={onClose}
        >
          &#10005;
        </button>
        <div className="modal-media-wrap">
          <img className="modal-media" src={asset(product.image)} alt={product.model} />
        </div>
        <div className="modal-body">
          <span className="product-model">{CATEGORY_TEXT[product.category] || 'Niyatech Product'}</span>
          <h3 id="product-modal-title">{product.model}</h3>
          <p className="product-desc">{product.desc}</p>
          {product.specs && product.specs.length > 0 ? (
            <>
              <h4 className="modal-subtitle">Specifications</h4>
              <ul className="product-specs">
                {product.specs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </>
          ) : null}
          <div className="modal-price-row">
            <div className="price">
              {product.price}
              <small>{product.note}</small>
            </div>
            <button type="button" className="btn btn--primary btn--sm" onClick={enquire}>
              Enquire Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
