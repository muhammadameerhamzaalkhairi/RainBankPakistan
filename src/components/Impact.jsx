import { useEffect, useRef, useState } from 'react'
import { animate, m, useInView, useReducedMotion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import { impact } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import Reveal from './ui/Reveal'
import Icon from './ui/Icon'
import { staggerChild, staggerParent } from './ui/motionPresets'

// Counts up to `value` once visible. Only used when a real number is provided.
function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, value])

  return (
    <span ref={ref} aria-label={`${value.toLocaleString()}${suffix}`}>
      <span aria-hidden="true">{(reduce ? value : shown).toLocaleString()}{suffix}</span>
    </span>
  )
}

export default function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="section-pad bg-leaf-soft">
      <div className="container-page">
        <SectionTitle id="impact-title" eyebrow={impact.eyebrow} title={impact.title} />

        <m.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {impact.stats.map((s, i) => {
            const hasNumber = typeof s.value === 'number'
            return (
              <m.li key={i} variants={staggerChild} className="ripple-hover rounded-card-lg bg-surface p-6 shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-leaf-soft text-eco-strong">
                  <Icon name={s.icon} size={20} />
                </span>
                <p className={`mt-5 font-heading font-bold text-primary-dark ${hasNumber ? 'text-[clamp(2.25rem,1.8rem+1.5vw,3rem)] leading-none' : 'text-xl text-primary-dark/60'}`}>
                  {hasNumber ? <CountUp value={s.value} suffix={s.suffix} /> : s.placeholder}
                </p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </m.li>
            )
          })}
        </m.ul>

        <Reveal className="mt-10 rounded-card-lg bg-surface/70 p-6 sm:p-8">
          <h3 className="text-h3">Achievements</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {impact.achievements.map((a) => (
              <li key={a} className="flex items-start gap-3 text-text/85">
                <CheckCircle2 size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-eco" />
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
