import { useEffect } from 'react'

// More than one dialog can be mounted during a hand-over (the product details
// modal closing while the enquiry popup opens), so the body scroll lock is
// reference-counted instead of a simple add/remove toggle.
let lockCount = 0

function lockBody() {
  lockCount += 1
  document.body.classList.add('modal-open')
}

function unlockBody() {
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) document.body.classList.remove('modal-open')
}

/**
 * Shared behaviour for every dialog (product details, enquiry popup, lightbox):
 * - locks page scrolling while open (the overlay scrolls natively)
 * - closes on Escape
 * - restores everything on unmount / close
 */
export function useModal(open, onClose) {
  useEffect(() => {
    if (!open) return undefined
    lockBody()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      unlockBody()
    }
  }, [open, onClose])
}
