import { useState } from 'react'
import { m, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react'

// The "Rain Bank" tank: fixed in the corner, fills with water as you scroll the page.
// Clicking it takes you back to the top (it is also the Back-to-top button).
// It stays mounted (only fades) so the water level is always in sync with the scroll.
export default function WaterFill() {
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const level = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
  const [visible, setVisible] = useState(false)
  const [percent, setPercent] = useState(0)

  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 600))
  useMotionValueEvent(scrollYProgress, 'change', (p) => setPercent(Math.round(p * 100)))

  function toTop() {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    document.getElementById('hero-title')?.focus({ preventScroll: true })
  }

  return (
    <m.button
      type="button"
      onClick={toTop}
      aria-label={`Back to top (Rain Bank ${percent}% full)`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      title="Back to top"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible || reduce ? 0 : 16 }}
      transition={{ duration: 0.25 }}
      className={`glass group fixed bottom-4 right-4 z-40 grid h-13 w-11 place-items-center rounded-2xl shadow-lift sm:bottom-8 sm:right-8 sm:h-16 sm:w-14 ${
        visible ? '' : 'pointer-events-none'
      }`}
    >
      <svg viewBox="0 0 40 48" className="h-9 w-7.5 sm:h-11 sm:w-9" aria-hidden="true">
        <defs>
          <clipPath id="tank-clip"><rect x="5" y="8" width="30" height="36" rx="7" /></clipPath>
          <linearGradient id="tank-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-aqua)" />
            <stop offset="1" stopColor="var(--color-primary-strong)" />
          </linearGradient>
        </defs>
        {/* lid */}
        <rect x="12" y="3" width="16" height="4" rx="2" fill="var(--color-primary-dark)" opacity=".7" />
        <g clipPath="url(#tank-clip)">
          <rect x="5" y="8" width="30" height="36" fill="var(--color-water-soft)" />
          <m.g style={{ scaleY: level, originY: 1 }}>
            <rect x="0" y="8" width="40" height="40" fill="url(#tank-water)" />
          </m.g>
        </g>
        <rect x="5" y="8" width="30" height="36" rx="7" fill="none" stroke="var(--color-primary-dark)" strokeWidth="2" opacity=".55" />
        {/* up arrow, always visible (works on touch, no hover needed): dark outline + white core */}
        <path d="M20 31V19m-5 5 5-5 5 5" fill="none" stroke="var(--color-primary-dark)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />
        <path d="M20 31V19m-5 5 5-5 5 5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </m.button>
  )
}
