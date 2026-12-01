import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { hero, nav } from '../data/content'
import Logo from './ui/Logo'
import Button from './ui/Button'

const links = nav.filter((l) => l.id !== 'contact') // "Get Involved" is shown as the button

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggleRef = useRef(null)
  const firstLinkRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  // Highlight the section currently in the middle of the screen
  useEffect(() => {
    // Watch every section (not only linked ones) so the pill clears on e.g. Hero/Impact
    const sections = document.querySelectorAll('main section[id]')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Mobile menu: lock page scroll, close on Escape, focus first link
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => window.innerWidth >= 1320 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`container-page transition-[padding] duration-300 ${scrolled ? 'pt-2' : 'pt-4'}`}>
        <nav
          aria-label="Main"
          className={`glass flex items-center justify-between gap-4 rounded-full pl-5 pr-2 transition-[padding,box-shadow] duration-300 ${
            scrolled ? 'py-1.5 shadow-lift' : 'py-2.5 shadow-soft'
          }`}
        >
          <a href="#top" className="shrink-0 rounded-full" aria-label="Rain Bank Pakistan â€” back to top">
            <Logo />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 min-[1320px]:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={`flex h-11 items-center whitespace-nowrap px-0.5 text-sm font-medium transition-colors ${
                    active === l.id ? 'text-primary-dark' : 'text-text/75 hover:text-primary-strong'
                  }`}
                >
                  {/* active pill: a simple color fade (no layout animation needed) */}
                  <span className={`rounded-full px-2 py-1.5 transition-colors duration-300 ${active === l.id ? 'bg-water-soft' : ''}`}>
                    {l.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <span className="hidden sm:block">
              {/* same label as the hero CTA: one name per action */}
              <Button href={hero.primaryCta.href} className="!min-h-11 !px-5 text-sm">{hero.primaryCta.label}</Button>
            </span>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-11 w-11 place-items-center rounded-full text-primary-dark hover:bg-water-soft min-[1320px]:hidden"
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <m.div
              id="mobile-menu"
              initial={{ opacity: 0, y: reduce ? 0 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: 0.22 }}
              className="glass mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-card-lg p-3 shadow-lift min-[1320px]:hidden"
            >
              <ul className="grid gap-1">
                {nav.map((l, i) => (
                  <li key={l.id}>
                    <a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === l.id ? 'true' : undefined}
                      className={`flex h-12 items-center rounded-2xl px-4 font-medium ${
                        active === l.id ? 'bg-water-soft text-primary-dark' : 'text-text hover:bg-water-soft/60'
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
