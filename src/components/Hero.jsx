import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { hero, site } from '../data/content'
import Button from './ui/Button'
import RainDrops from './ui/RainDrops'

// Splits "Every Drop Counts. Every Action Matters." into two lines of words,
// each word carrying its overall position (used for the stagger delay)
let n = 0
const lines = hero.headline
  .split(/(?<=\.)\s+/)
  .map((l) => l.split(' ').map((text) => ({ text, i: n++ })))

export default function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  // Parallax: small drops drift at different speeds (off for reduced motion)
  const ySlow = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -60])
  const yFast = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -150])
  const yDrop = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 40])

  const word = {
    hidden: { opacity: 0, y: reduce ? 0 : '0.45em' },
    show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.05 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] } }),
  }
  const fadeIn = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-linear-to-b from-bg via-bg to-water-soft pt-28 pb-16"
    >
      {/* Rain is lighter behind the text column so it never competes with reading */}
      <RainDrops className="-z-10 [mask-image:linear-gradient(to_right,rgb(0_0_0/0.3),#000_65%)]" />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <m.p {...fadeIn(0)} className="mb-5 flex items-center gap-2 text-sm font-semibold text-eco-strong">
            {site.name} <span aria-hidden="true" className="h-1 w-1 rounded-full bg-eco" /> {site.initiativeLine}
          </m.p>

          <h1 id="hero-title" tabIndex={-1} className="text-display max-w-[14ch] outline-none">
            {lines.map((words, li) => (
              <span key={li} className="block">
                {words.map((w) => (
                  <m.span key={w.i} className="mr-[0.24em] inline-block" variants={word} initial="hidden" animate="show" custom={w.i}>
                    {w.text}
                  </m.span>
                ))}
              </span>
            ))}
          </h1>

          {/* Not animated: this is the page's largest text, so it paints immediately (better LCP) */}
          <p className="mt-6 max-w-[46ch] text-lead text-muted">
            {hero.subline}
          </p>

          <m.div {...fadeIn(0.45)} className="mt-9 flex flex-wrap gap-3">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="secondary">{hero.secondaryCta.label}</Button>
          </m.div>
        </div>

        {/* The memorable bit: a big drop that holds water and grows a sprout */}
        <div className="relative mx-auto hidden w-full max-w-[380px] md:block" aria-hidden="true">
          <m.div style={{ y: yDrop }} initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <BigDrop />
          </m.div>
          <m.div style={{ y: ySlow }} className="absolute -left-8 top-10">
            <SmallDrop size={34} className="animate-float" />
          </m.div>
          <m.div style={{ y: yFast }} className="absolute -right-4 top-1/3">
            <SmallDrop size={22} className="animate-float [animation-delay:-2s]" />
          </m.div>
          <m.div style={{ y: ySlow }} className="absolute bottom-6 -left-2">
            <SmallDrop size={16} className="animate-float [animation-delay:-4s]" />
          </m.div>
        </div>
      </div>
    </section>
  )
}

function SmallDrop({ size, className = '' }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 20 25" className={className}>
      <path d="M10 0S0 11.2 0 16a10 10 0 0 0 20 0C20 11.2 10 0 10 0Z" fill="var(--color-aqua)" opacity=".55" />
    </svg>
  )
}

const DROP = 'M200 18C200 18 52 196 52 306a148 148 0 0 0 296 0C348 196 200 18 200 18Z'
// 800 wide with a 200-unit period, so sliding it by half its width loops seamlessly
const WAVE =
  'M0 20 C 25 0, 75 0, 100 20 S 175 40, 200 20 S 275 0, 300 20 S 375 40, 400 20 S 475 0, 500 20 S 575 40, 600 20 S 675 0, 700 20 S 775 40, 800 20 V 300 H 0 Z'
const waveStyle = { transformBox: 'fill-box' }

function BigDrop() {
  return (
    <svg viewBox="0 0 400 470" className="w-full drop-shadow-[0_30px_50px_rgb(14_127_184_/_0.25)]">
      <defs>
        <linearGradient id="hd-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset="1" stopColor="var(--color-water-soft)" />
        </linearGradient>
        <linearGradient id="hd-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-aqua)" />
          <stop offset="1" stopColor="var(--color-primary-dark)" />
        </linearGradient>
        <clipPath id="hd-clip"><path d={DROP} /></clipPath>
      </defs>

      {/* glass body */}
      <path d={DROP} fill="url(#hd-glass)" />

      <g clipPath="url(#hd-clip)">
        {/* sprout growing from the water */}
        <g fill="none" strokeLinecap="round">
          <path d="M200 300 C200 260 198 230 200 196" stroke="var(--color-eco-strong)" strokeWidth="6" />
          <path d="M200 236 C176 232 156 214 152 186 C180 186 198 204 200 236Z" fill="var(--color-eco)" />
          <path d="M200 212 C224 206 242 186 244 158 C216 160 200 180 200 212Z" fill="var(--color-eco)" opacity=".85" />
        </g>
        {/* water: two waves drifting at different speeds */}
        <g transform="translate(0 286)">
          <path d={WAVE} fill="var(--color-aqua)" opacity=".35" className="animate-wave-slow" style={waveStyle} />
        </g>
        <g transform="translate(0 296)">
          <path d={WAVE} fill="url(#hd-water)" className="animate-wave" style={waveStyle} />
        </g>
      </g>

      {/* outline + highlight */}
      <path d={DROP} fill="none" stroke="var(--color-primary)" strokeOpacity=".25" strokeWidth="2" />
      <path d="M110 300 a92 92 0 0 0 54 84" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".6" />
    </svg>
  )
}
