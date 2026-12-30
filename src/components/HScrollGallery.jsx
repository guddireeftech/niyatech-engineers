import { useCallback, useEffect, useRef, useState } from 'react'
import { GALLERY_TAGS, asset } from '../data'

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

function ChevronIcon({ dir }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === 'left' ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
    </svg>
  )
}

function SwipeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16" />
      <path d="M8 8l-4 4 4 4" />
      <path d="M16 8l4 4-4 4" />
    </svg>
  )
}

const INITIAL_VIEW = { atStart: true, atEnd: false, progress: 0, thumb: 100 }

/**
 * Horizontal gallery showcase for the home page.
 * - native horizontal scrolling (touch / trackpad / shift+wheel)
 * - mouse drag-to-scroll
 * - floating arrow buttons over the stage (scroll by ~80% of the visible width)
 * - custom progress bar under the stage (the native scrollbar is hidden)
 * - clicking a card opens the lightbox (onSelect(index))
 * NOTE: no CSS scroll-snap here on purpose - `mandatory` snapping was what
 * made the strip jump back and feel "stuck" before.
 */
export default function HScrollGallery({ images, onSelect, label = 'Machine gallery' }) {
  const scrollerRef = useRef(null)
  const [view, setView] = useState(INITIAL_VIEW)
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false, id: null })

  const update = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const atStart = el.scrollLeft <= 4
    const atEnd = max <= 4 || el.scrollLeft >= max - 4
    const progress = max > 4 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1
    // the thumb is as wide as the visible part of the strip (at least 14% so it stays grabbable)
    const thumb = el.scrollWidth > 0 ? Math.min(100, Math.max(14, (el.clientWidth / el.scrollWidth) * 100)) : 100
    const next = {
      atStart,
      atEnd,
      progress: Math.round(progress * 1000) / 1000,
      thumb: Math.round(thumb * 10) / 10,
    }
    setView((s) =>
      s.atStart === next.atStart &&
      s.atEnd === next.atEnd &&
      s.progress === next.progress &&
      s.thumb === next.thumb
        ? s
        : next,
    )
  }, [])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return undefined
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update, images.length])

  const scrollByDir = (dir) => {
    const el = scrollerRef.current
    if (!el) return
    const amount = Math.max(Math.round(el.clientWidth * 0.8), 280)
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  /* ---- mouse drag to scroll ---- */
  const onPointerDown = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return
    const el = scrollerRef.current
    if (!el) return
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false, id: e.pointerId }
  }

  const onPointerMove = (e) => {
    const d = drag.current
    if (!d.active) return
    const el = scrollerRef.current
    if (!el) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      try {
        el.setPointerCapture(d.id)
      } catch {
        /* older browsers */
      }
    }
    if (d.moved) el.scrollLeft = d.startLeft - dx
  }

  const endDrag = () => {
    const d = drag.current
    if (!d.active) return
    d.active = false
    const el = scrollerRef.current
    if (el && el.hasPointerCapture && el.hasPointerCapture(d.id)) {
      try {
        el.releasePointerCapture(d.id)
      } catch {
        /* noop */
      }
    }
  }

  // swallow the click that follows a drag
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  // keyboard support: Left / Right arrows page through the strip, Home / End jump to the edges
  const onKeyDown = (e) => {
    const el = scrollerRef.current
    if (!el) return
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollByDir(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollByDir(1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      el.scrollTo({ left: 0, behavior: 'smooth' })
    } else if (e.key === 'End') {
      e.preventDefault()
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' })
    }
  }

  return (
    <div className="h-gallery">
      <div className="h-stage">
        <div
          className="h-scroll"
          ref={scrollerRef}
          role="region"
          aria-label={label}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
          onKeyDown={onKeyDown}
        >
          {images.map((img, i) => (
            <button
              type="button"
              key={img.src + '-' + i}
              className={'h-card' + (i === 0 ? ' h-card--feature' : '')}
              data-fx="fade"
              data-fx-delay={(i % 4) * 0.08 + 's'}
              onClick={() => onSelect && onSelect(i)}
              aria-label={'Open ' + img.alt + ' in full size'}
            >
              <span className="h-card-media">
                <img src={asset(img.src)} alt={img.alt} loading="lazy" draggable="false" />
                <span className="h-card-tag">{GALLERY_TAGS[img.category] || 'Niyatech'}</span>
                <span className="h-card-zoom" aria-hidden="true">
                  <ZoomIcon />
                </span>
                <span className="h-card-caption">
                  <span className="h-card-label">{img.alt}</span>
                </span>
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="h-arrow h-arrow--prev"
          aria-label="Scroll left"
          onClick={() => scrollByDir(-1)}
          disabled={view.atStart}
        >
          <ChevronIcon dir="left" />
        </button>
        <button
          type="button"
          className="h-arrow h-arrow--next"
          aria-label="Scroll right"
          onClick={() => scrollByDir(1)}
          disabled={view.atEnd}
        >
          <ChevronIcon dir="right" />
        </button>
      </div>

      <div className="h-foot">
        <span className="h-hint">
          <SwipeIcon />
          Drag, swipe or use the arrows — click any photo to view it full size.
        </span>
        <span className="h-progress" aria-hidden="true">
          <span
            className="h-progress-thumb"
            style={{ width: view.thumb + '%', left: view.progress * (100 - view.thumb) + '%' }}
          ></span>
        </span>
      </div>
    </div>
  )
}
