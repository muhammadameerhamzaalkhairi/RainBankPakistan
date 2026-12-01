import { useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { howItWorks, site } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import Reveal from './ui/Reveal'
import Icon from './ui/Icon'

const steps = howItWorks.steps
const last = steps.length - 1

// Interactive diagram: Rain → Roof → Pipe → Tank → Use.
// Built as accessible tabs: click/tap, hover (mouse), or Arrow keys.
export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])
  const reduce = useReducedMotion()

  function onKeyDown(e) {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    let next = null
    if (e.key in keys) next = (active + keys[e.key] + steps.length) % steps.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const step = steps[active]

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section-pad bg-bg">
      <div className="container-page">
        <SectionTitle id="how-title" eyebrow={howItWorks.eyebrow} title={howItWorks.title} intro={howItWorks.intro} />

        <Reveal className="mt-14 rounded-card-xl bg-surface p-5 shadow-soft sm:p-10">
          {/* Steps + pipe */}
          <div className="relative">
            {/* Pipe track runs from the first node's center to the last */}
            <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-6 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-water-soft sm:top-8 sm:h-2">
              <m.div
                className="absolute inset-0 origin-left rounded-full bg-primary"
                animate={{ scaleX: active / last }}
                transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* water droplets flowing along the pipe */}
              <div
                className="motion-decor animate-flow absolute inset-y-0 left-0 w-[200%] opacity-70"
                style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgb(255 255 255 / 0) 0 18px, rgb(255 255 255 / 0.85) 18px 26px)' }}
              />
            </div>

            <div role="tablist" aria-label="Rainwater harvesting steps" className="relative grid grid-cols-5" onKeyDown={onKeyDown}>
              {steps.map((s, i) => {
                const selected = i === active
                const reached = i <= active
                return (
                  <button
                    key={s.id}
                    ref={(el) => (tabRefs.current[i] = el)}
                    type="button"
                    role="tab"
                    id={`how-tab-${s.id}`}
                    aria-selected={selected}
                    aria-controls="how-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                    className="group flex flex-col items-center gap-3 rounded-2xl px-1 pb-2 text-center"
                  >
                    <span
                      className={`relative grid h-12 w-12 place-items-center rounded-full transition-[background-color,color,box-shadow,transform] duration-300 sm:h-16 sm:w-16 ${
                        selected
                          ? 'scale-110 bg-primary-strong text-white shadow-glow'
                          : reached
                            ? 'bg-water-soft text-primary-dark ring-2 ring-primary/40'
                            : 'bg-surface text-primary ring-1 ring-primary/20 group-hover:ring-primary/50'
                      }`}
                    >
                      <Icon name={s.icon} size={22} className="sm:h-7 sm:w-7" />
                    </span>
                    <span className={`text-xs font-semibold leading-tight sm:text-sm ${selected ? 'text-primary-dark' : 'text-muted'}`}>
                      {s.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Detail panel */}
          <div
            id="how-panel"
            role="tabpanel"
            aria-labelledby={`how-tab-${step.id}`}
            aria-live="polite"
            className="mt-8 min-h-[9.5rem] rounded-card bg-water-soft/60 p-6 sm:mt-10 sm:min-h-[8rem] sm:p-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={step.id}
                initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                transition={{ duration: 0.25 }}
                className="flex gap-5"
              >
                <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-surface text-primary shadow-soft sm:grid">
                  <Icon name={step.icon} size={26} />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted">Step {active + 1} of {steps.length}</p>
                  <h3 className="mt-1 text-h3">{step.label}</h3>
                  <p className="mt-2 max-w-[62ch] text-text/85">{step.detail}</p>
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          <p className="mt-5 text-sm text-muted">
            <span className="sr-only">Tip: </span>Hover, tap or use the arrow keys to explore each step. {site.nonDrinkingNote}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
