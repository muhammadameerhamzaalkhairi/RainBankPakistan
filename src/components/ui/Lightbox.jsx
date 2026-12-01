import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import ImagePlaceholder from './ImagePlaceholder'

// Native <dialog> lightbox: Esc closes, focus is trapped and restored by the browser.
// Arrow keys move between photos. Clicking the dark backdrop closes it.
export default function Lightbox({ items, index, onClose, onChange }) {
  const ref = useRef(null)
  const closeRef = useRef(null)
  const open = index !== null

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      closeRef.current?.focus()
    }
    if (!open && d.open) d.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, items.length, onChange])

  const item = open ? items[index] : null

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label="Photo viewer"
      className="m-auto w-[min(92vw,960px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-primary-dark/80 backdrop:backdrop-blur-sm"
    >
      {item && (
        <figure className="m-0">
          <div className="aspect-[3/2] overflow-hidden rounded-card-lg bg-surface shadow-lift">
            <ImagePlaceholder src={item.src} alt={item.alt} />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-white">
            <span className="text-sm">{item.alt}</span>
            <span className="shrink-0 text-sm text-white/80">{index + 1} / {items.length}</span>
          </figcaption>
        </figure>
      )}
      <div className="absolute -top-14 right-0 flex gap-2">
        <LbButton label="Previous photo" onClick={() => onChange((index - 1 + items.length) % items.length)}><ChevronLeft size={22} /></LbButton>
        <LbButton label="Next photo" onClick={() => onChange((index + 1) % items.length)}><ChevronRight size={22} /></LbButton>
        <LbButton ref={closeRef} label="Close photo viewer" onClick={onClose}><X size={22} /></LbButton>
      </div>
    </dialog>
  )
}

function LbButton({ label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full bg-surface text-primary-dark shadow-soft hover:bg-water-soft"
      {...props}
    >
      <span aria-hidden="true">{children}</span>
    </button>
  )
}
