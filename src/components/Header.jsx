import { useEffect, useState } from 'react'
import { NAV, asset } from '../data'

export default function Header({ route }) {
  // the menu state remembers which route it was opened on, so navigating
  // (including with the browser back/forward buttons) always closes it
  const [menu, setMenu] = useState({ open: false, route })
  const open = menu.route === route && menu.open
  const setOpen = (value) => setMenu({ open: value, route })

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={'site-header' + (scrolled ? ' scrolled' : '')} id="top">
      <div className="container header-inner">
        <a href="#/" className="brand" aria-label="Niyatech Engineers - Home" onClick={() => setOpen(false)}>
          <img src={asset('/logo.png')} alt="Niyatech Engineers - Speed | Precision | Technology" />
        </a>
        <button
          type="button"
          className={'nav-toggle' + (open ? ' open' : '')}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={'nav' + (open ? ' open' : '')} id="primary-nav">
          {NAV.map((n) => (
            <li key={n.route}>
              <a
                href={'#' + n.route}
                className={route === n.route ? 'active' : undefined}
                aria-current={route === n.route ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#/contact" className="nav-cta" onClick={() => setOpen(false)}>
              Get a Quote
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
