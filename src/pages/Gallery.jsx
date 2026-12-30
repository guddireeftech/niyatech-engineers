import { useCallback, useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Lightbox from '../components/Lightbox'
import CtaBand from '../components/CtaBand'
import { GALLERY_FILTERS, GALLERY_IMAGES, GALLERY_TAGS, asset } from '../data'

const HIGHLIGHTS = GALLERY_IMAGES.filter((g) => g.category === 'featured')
const PRODUCT_PHOTOS = GALLERY_IMAGES.filter((g) => g.category !== 'featured')

const FILTER_LABELS = Object.fromEntries(GALLERY_FILTERS.map((f) => [f.id, f.label]))

function photoCount(id) {
  if (id === 'all') return GALLERY_IMAGES.length
  if (id === 'featured') return HIGHLIGHTS.length
  return PRODUCT_PHOTOS.filter((g) => g.category === id).length
}

function ZoomIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="M21 3l-7 7" />
      <path d="M3 21l7-7" />
    </svg>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [index, setIndex] = useState(null)
  const closeLightbox = useCallback(() => setIndex(null), [])

  const isAll = filter === 'all'
  const showHighlights = isAll || filter === 'featured'

  const gridItems = useMemo(() => {
    if (isAll) return PRODUCT_PHOTOS
    if (filter === 'featured') return []
    return PRODUCT_PHOTOS.filter((g) => g.category === filter)
  }, [filter, isAll])

  // the lightbox browses exactly the photos that are on screen right now
  const lightboxImages = isAll ? [...HIGHLIGHTS, ...PRODUCT_PHOTOS] : filter === 'featured' ? HIGHLIGHTS : gridItems
  const gridOffset = isAll ? HIGHLIGHTS.length : 0

  const pickFilter = (id) => {
    setFilter(id)
    setIndex(null)
  }

  return (
    <>
      <PageHero
        size="sm"
        title="Gallery"
        text="A gallery of our machines - continuous inkjet printers, thermal inkjet printers, handheld inkjet printers, packaging machines and laser marking systems."
      />

      {/* ============ FILTERABLE PHOTO GALLERY ============ */}
      <section className="section">
        <div className="container">
          <SectionHead
            title="Machines in Images"
            text={`Browse all ${GALLERY_IMAGES.length} photos by category — click any photo to open it in the lightbox.`}
          />

          <div className="gallery-toolbar" role="group" aria-label="Filter gallery by category">
            {GALLERY_FILTERS.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  className={'gallery-chip' + (active ? ' is-active' : '')}
                  aria-pressed={active}
                  onClick={() => pickFilter(f.id)}
                >
                  {f.label}
                  <span className="gallery-chip-count">{photoCount(f.id)}</span>
                </button>
              )
            })}
          </div>

          {/* key={filter} re-mounts the results so the entry animation replays on every filter change */}
          <div className="gallery-results" key={filter}>
            {showHighlights ? (
              <div className="gallery-group">
                <div className="gallery-group-head">
                  <h3>Highlights</h3>
                  <span>{HIGHLIGHTS.length} photos</span>
                </div>
                <div className="gallery-highlights">
                  {HIGHLIGHTS.map((img, i) => (
                    <div className="gallery-cell" style={{ '--i': i }} key={img.src}>
                      <button
                        type="button"
                        className="gallery-shot gallery-shot--wide"
                        onClick={() => setIndex(i)}
                        aria-label={'Open ' + img.alt + ' in full size'}
                      >
                        <span className="gallery-thumb">
                          <img src={asset(img.src)} alt={img.alt} loading="lazy" draggable="false" />
                          <span className="gallery-tag">{GALLERY_TAGS.featured}</span>
                          <span className="gallery-zoom">
                            <ZoomIcon />
                          </span>
                          <span className="gallery-caption">{img.alt}</span>
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {gridItems.length > 0 ? (
              <div className="gallery-group">
                <div className="gallery-group-head">
                  <h3>{isAll ? 'Product Photos' : FILTER_LABELS[filter]}</h3>
                  <span>
                    {gridItems.length} {gridItems.length === 1 ? 'photo' : 'photos'}
                  </span>
                </div>
                <div className="gallery-grid">
                  {gridItems.map((img, i) => (
                    <div className="gallery-cell" style={{ '--i': i }} key={img.src}>
                      <button
                        type="button"
                        className="gallery-shot"
                        onClick={() => setIndex(gridOffset + i)}
                        aria-label={'Open ' + img.alt + ' in full size'}
                      >
                        <span className="gallery-thumb">
                          <img src={asset(img.src)} alt={img.alt} loading="lazy" draggable="false" />
                          <span className="gallery-tag">{GALLERY_TAGS[img.category] || 'Niyatech'}</span>
                          <span className="gallery-zoom">
                            <ZoomIcon />
                          </span>
                        </span>
                        <span className="gallery-meta">
                          <span className="gallery-name">{img.alt}</span>
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section section--tint">
        <div className="container">
          <CtaBand
            title="Looking for a Specific Machine?"
            text="Check the product pages or contact us for details and quotations."
            primary={{ label: 'View Products', href: '#/products' }}
          />
        </div>
      </section>

      <Lightbox images={lightboxImages} index={index} onChange={setIndex} onClose={closeLightbox} />
    </>
  )
}
