import { useEffect, useState } from 'react'
import { COMPANY, MAP } from '../data'

/**
 * Office address + embedded Google Map + "Get Directions" link.
 * Shared by the Contact page ("Find Us") and the About page (Contact Details).
 *
 * The iframe is loaded eagerly so the map is usually ready by the time the
 * visitor scrolls to it. A soft "Loading map..." layer covers the frame while
 * it loads: the iframe's load event fires before the map tiles have actually
 * painted, so the layer is kept for a short moment after load and then fades.
 */
export default function LocationMap() {
  const [loaded, setLoaded] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (!loaded) return undefined
    const timer = setTimeout(() => setRevealed(true), 2500)
    return () => clearTimeout(timer)
  }, [loaded])

  return (
    <div className="map-wrap">
      <div className="map-head">
        <div className="map-pin" aria-hidden="true">
          📍
        </div>
        <div className="map-address">
          <strong>{COMPANY.name}</strong>
          <span>{COMPANY.addressOneLine}</span>
        </div>
        <div className="map-actions">
          <a className="btn btn--primary btn--sm" href={MAP.directions} target="_blank" rel="noopener noreferrer">
            Get Directions
          </a>
          <a className="btn btn--outline btn--sm" href={MAP.view} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
        </div>
      </div>
      <div className="map-frame">
        <div className={'map-loading' + (revealed ? ' is-hidden' : '')} aria-hidden="true">
          Loading map&hellip;
        </div>
        <iframe
          title={COMPANY.name + ' location on Google Maps'}
          src={MAP.embed}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
        ></iframe>
      </div>
    </div>
  )
}
