import { useEffect, useRef } from 'react'
import { asset } from '../data'
import { useModal } from '../lib/useModal'

export default function Lightbox({ images, index, onClose, onChange }) {
  const open = typeof index === 'number' && index >= 0 && index < images.length
  useModal(open, onClose)
  const closeRef = useRef(null)

  // keyboard navigation (left / right arrows)
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length)
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, images.length, onChange])

  useEffect(() => {
    if (open && closeRef.current) closeRef.current.focus()
  }, [open])

  if (!open) return null

  const img = images[index]
  const prev = () => onChange((index - 1 + images.length) % images.length)
  const next = () => onChange((index + 1) % images.length)

  return (
    <div className="modal-overlay lightbox-overlay" onClick={onClose}>
      <div
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={'Image preview: ' + img.alt}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" ref={closeRef} className="modal-close lightbox-close" aria-label="Close image preview" onClick={onClose}>
          &#10005;
        </button>
        <img className="lightbox-img" src={asset(img.src)} alt={img.alt} />
        <div className="lightbox-bar">
          <button type="button" className="lightbox-nav" aria-label="Previous image" onClick={prev}>
            &#10094;
          </button>
          <span className="lightbox-count" aria-live="polite">
            {index + 1} / {images.length}
            <em>{img.alt}</em>
          </span>
          <button type="button" className="lightbox-nav" aria-label="Next image" onClick={next}>
            &#10095;
          </button>
        </div>
      </div>
    </div>
  )
}
