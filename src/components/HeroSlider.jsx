import { useEffect, useRef, useState } from 'react'
import { SLIDES, asset } from '../data'

const INTERVAL = 4500

export default function HeroSlider({ children }) {
  const [idx, setIdx] = useState(0)
  const pausedRef = useRef(false)
  const touchX = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => {
      if (!pausedRef.current) setIdx((i) => (i + 1) % SLIDES.length)
    }, INTERVAL)
    return () => clearInterval(timer)
  }, [])

  const go = (i) => setIdx(((i % SLIDES.length) + SLIDES.length) % SLIDES.length)

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 45) go(idx + (dx < 0 ? 1 : -1))
  }

  return (
    <section
      className="hero"
      id="home"
      onMouseEnter={() => {
        pausedRef.current = true
      }}
      onMouseLeave={() => {
        pausedRef.current = false
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero-slider">
        {SLIDES.map((s, i) => (
          <div
            key={s.src}
            className={'hero-slide' + (i === idx ? ' active' : '')}
            style={{ backgroundImage: `url(${asset(s.src)})` }}
            role="img"
            aria-label={s.alt}
            aria-hidden={i !== idx}
          />
        ))}
      </div>
      <button type="button" className="hero-arrow prev" aria-label="Previous slide" onClick={() => go(idx - 1)}>
        &#10094;
      </button>
      <button type="button" className="hero-arrow next" aria-label="Next slide" onClick={() => go(idx + 1)}>
        &#10095;
      </button>
      {children}
      <div className="hero-nav">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className={i === idx ? 'active' : ''}
            data-i={i}
            aria-label={'Slide ' + (i + 1)}
            aria-current={i === idx}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
    </section>
  )
}
