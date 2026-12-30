// ============================================================
// Scroll helpers (native scrolling only).
//
// The earlier custom wheel engine captured `wheel` events and pushed the page
// towards a target position with requestAnimationFrame. That loop could get
// stuck (rAF throttling, fractional scroll positions) and then the page would
// stop scrolling entirely - e.g. it never moved past the home gallery strip or
// refused to scroll back up from the bottom.
//
// Scrolling is now left 100% to the browser (wheel, trackpad, touch, keyboard,
// scrollbar) which can never get stuck. These helpers only ask the browser for
// native smooth programmatic scrolls (section links, back-to-top, route change).
// ============================================================

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Instant jump to a Y position (used on route change). */
export function jumpTo(y) {
  window.scrollTo(0, Math.max(0, y))
}

/** Smoothly scroll to a Y position using the browser's native smooth scrolling. */
export function scrollToY(y) {
  const top = Math.max(0, y)
  if (prefersReducedMotion()) {
    window.scrollTo(0, top)
    return
  }
  try {
    window.scrollTo({ top, left: 0, behavior: 'smooth' })
  } catch {
    // very old browsers: no options object support
    window.scrollTo(0, top)
  }
}
