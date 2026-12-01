import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { futureGoals } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import Reveal from './ui/Reveal'
import Icon from './ui/Icon'

// Timeline whose line fills with water as you scroll through it.
export default function FutureGoals() {
  const listRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })

  return (
    <section id="future-goals" aria-labelledby="goals-title" className="section-pad bg-water-soft">
      <div className="container-page">
        <SectionTitle id="goals-title" eyebrow={futureGoals.eyebrow} title={futureGoals.title} intro={futureGoals.intro} />

        <div ref={listRef} className="relative mt-14">
          {/* track + water fill (left on mobile, centered on desktop) */}
          <div aria-hidden="true" className="absolute bottom-2 left-[1.375rem] top-2 w-1 -translate-x-1/2 rounded-full bg-surface lg:left-1/2">
            <m.div
              className="h-full w-full origin-top rounded-full bg-linear-to-b from-aqua to-primary-strong"
              style={{ scaleY: reduce ? 1 : fill }}
            />
          </div>

          <ol className="relative grid gap-8 lg:gap-4">
            {futureGoals.steps.map((g, i) => {
              const right = i % 2 === 1
              return (
                <li key={g.title} className="relative grid grid-cols-[2.75rem_1fr] gap-5 lg:grid-cols-[1fr_3rem_1fr] lg:gap-8">
                  <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-surface text-primary-strong shadow-soft ring-4 ring-water-soft lg:col-start-2 lg:row-start-1 lg:mx-auto lg:h-12 lg:w-12">
                    <Icon name={g.icon} size={20} />
                  </span>
                  <Reveal
                    y={14}
                    className={`rounded-card-lg bg-surface p-6 shadow-soft lg:row-start-1 ${right ? 'lg:col-start-3' : 'lg:col-start-1 lg:text-right'}`}
                  >
                    <h3 className="text-h3">{g.title}</h3>
                    <p className="mt-2 text-text/85">{g.text}</p>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
