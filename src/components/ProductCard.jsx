import { CATEGORY_TEXT, asset } from '../data'

export default function ProductCard({ product, onSelect, onEnquire, delay = 0 }) {
  const interactive = typeof onSelect === 'function'
  const canEnquire = typeof onEnquire === 'function'

  const open = () => {
    if (onSelect) onSelect(product)
  }

  const onKeyDown = (e) => {
    // ignore keys pressed on the inner "Enquire" button
    if (!interactive || e.target !== e.currentTarget) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      open()
    }
  }

  // "Enquire" opens the enquiry popup right here (product name pre-filled)
  const onEnquireClick = (e) => {
    e.stopPropagation()
    if (!canEnquire) return
    e.preventDefault()
    onEnquire(product)
  }

  return (
    <article
      className="product-card"
      data-fx="reveal"
      data-fx-delay={delay ? delay + 's' : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? product.model + ' - view details' : undefined}
      onClick={open}
      onKeyDown={onKeyDown}
      style={{ cursor: interactive ? 'pointer' : 'default' }}
    >
      <div className="product-media">
        <img src={asset(product.image)} alt={product.model} loading="lazy" />
      </div>
      <div className="product-body">
        <span className="product-model">{CATEGORY_TEXT[product.category] || 'Niyatech Product'}</span>
        <h3>{product.model}</h3>
        <p className="product-desc">{product.desc}</p>
        {product.specs && product.specs.length > 0 ? (
          <ul className="product-specs">
            {product.specs.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        ) : null}
        <div className="product-foot">
          <div className="price">
            {product.price}
            <small>{product.note}</small>
          </div>
          {canEnquire ? (
            <button type="button" className="link-more link-more--btn" onClick={onEnquireClick}>
              Enquire &rarr;
            </button>
          ) : (
            <a className="link-more" href="#/contact" onClick={(e) => e.stopPropagation()}>
              Enquire &rarr;
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
