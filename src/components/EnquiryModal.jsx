import { useEffect, useRef, useState } from 'react'
import { CATEGORY_TEXT, COMPANY, asset } from '../data'
import { useModal } from '../lib/useModal'

/**
 * Product enquiry popup.
 * Opens right on the current page (no redirect to the contact page) with the
 * product already filled in - a "Product of interest" banner, a read-only
 * Product field and a ready-made message mentioning the product name.
 *
 * The inner form is mounted fresh every time the popup opens, so its "sent"
 * state and the prefilled message never leak from one product to another.
 */
function EnquiryForm({ product, onClose }) {
  const [sent, setSent] = useState(false)
  const formRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (closeRef.current) closeRef.current.focus()
  }, [])

  const onSubmit = (e) => {
    e.preventDefault()
    const form = formRef.current
    if (form && !form.reportValidity()) return
    setSent(true)
  }

  return (
    <>
      <button
        type="button"
        ref={closeRef}
        className="modal-close"
        aria-label="Close enquiry form"
        onClick={onClose}
      >
        &#10005;
      </button>

      {sent ? (
        <div className="enquiry-done" role="status" aria-live="polite">
          <div className="enquiry-done-icon" aria-hidden="true">
            &#10003;
          </div>
          <h3>Thank you!</h3>
          <p>
            Your enquiry for <strong>{product.model}</strong> has been submitted. Our team will contact you shortly.
          </p>
          <div className="enquiry-done-actions">
            <a className="btn btn--outline" href={COMPANY.phoneHref}>
              Call {COMPANY.phone}
            </a>
            <button type="button" className="btn btn--primary" onClick={onClose}>
              Done
            </button>
          </div>
        </div>
      ) : (
        <>
          <span className="enquiry-eyebrow">Product Enquiry</span>
          <h3 className="enquiry-title">Enquire Now</h3>

          <div className="enquiry-product">
            <img src={asset(product.image)} alt={product.model} />
            <div>
              <small>Product of interest</small>
              <strong>{product.model}</strong>
              <p>{CATEGORY_TEXT[product.category] || 'Niyatech Product'}</p>
            </div>
          </div>

          <form
            ref={formRef}
            className="enquiry-form"
            onSubmit={onSubmit}
            aria-label={'Enquiry form for ' + product.model}
          >
            <div className="form-row">
              <div>
                <label htmlFor="enq-name">Name *</label>
                <input type="text" id="enq-name" name="name" placeholder="Your name" required autoComplete="name" />
              </div>
              <div>
                <label htmlFor="enq-email">Email *</label>
                <input
                  type="email"
                  id="enq-email"
                  name="email"
                  placeholder="your.email@example.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="form-row" style={{ marginTop: 16 }}>
              <div>
                <label htmlFor="enq-phone">Phone No.</label>
                <input type="tel" id="enq-phone" name="phone" placeholder="+91 00000 00000" autoComplete="tel" />
              </div>
              <div>
                <label htmlFor="enq-product">Product</label>
                <input type="text" id="enq-product" name="product" value={product.model} readOnly />
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <label htmlFor="enq-message">Message</label>
              <textarea
                id="enq-message"
                name="message"
                rows="3"
                defaultValue={
                  'Hi, I would like to know more about ' + product.model + ' and request a quotation.'
                }
              ></textarea>
            </div>
            <div className="enquiry-actions">
              <button type="submit" className="btn btn--primary">
                Send Enquiry
              </button>
              <span className="enquiry-note">
                Or call us at <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              </span>
            </div>
          </form>
        </>
      )}
    </>
  )
}

export default function EnquiryModal({ product, onClose }) {
  const open = !!product
  useModal(open, onClose)
  if (!product) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal modal--enquiry"
        role="dialog"
        aria-modal="true"
        aria-label={'Enquiry form for ' + product.model}
        onClick={(e) => e.stopPropagation()}
      >
        <EnquiryForm key={product.id} product={product} onClose={onClose} />
      </div>
    </div>
  )
}
