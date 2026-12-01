import { m } from 'motion/react'
import { mission, vision } from '../data/content'
import Reveal from './ui/Reveal'
import { staggerChild, staggerParent } from './ui/motionPresets'
import Icon from './ui/Icon'

export default function VisionMission() {
  return (
    <section id="vision" aria-labelledby="vision-title" className="section-pad bg-leaf-soft">
      <div className="container-page">
        {/* Vision: one large statement */}
        <Reveal className="relative overflow-hidden rounded-card-xl bg-surface px-6 py-12 shadow-soft sm:px-12 sm:py-16">
          <svg aria-hidden="true" viewBox="0 0 200 250" className="pointer-events-none absolute -right-10 -top-10 w-56 opacity-[0.07] sm:w-72">
            <path d="M100 0S0 112 0 160a100 100 0 0 0 200 0C200 112 100 0 100 0Z" fill="var(--color-primary)" />
          </svg>
          <h2 id="vision-title" className="text-sm font-semibold text-eco-strong" style={{ fontFamily: 'var(--font-body)' }}>
            {vision.title}
          </h2>
          <blockquote className="relative mt-4 max-w-[38ch] font-heading text-[clamp(1.375rem,1.05rem+1.4vw,2.125rem)] font-semibold leading-[1.3] text-primary-dark">
            “{vision.text}”
          </blockquote>
        </Reveal>

        {/* Mission: the brief numbers these points, so the numbers carry meaning */}
        <div className="mt-16">
          <Reveal>
            <h2 className="text-h2">{mission.title}</h2>
          </Reveal>
          <m.ol
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid gap-x-8 gap-y-2 md:grid-cols-2"
          >
            {mission.points.map((p, i) => (
              <m.li
                key={p.text}
                variants={staggerChild}
                className="flex gap-4 border-t border-eco/20 py-5"
              >
                <span className="w-7 shrink-0 font-heading text-lg font-bold text-eco-strong" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-surface text-eco shadow-soft sm:grid">
                  <Icon name={p.icon} size={20} />
                </span>
                <p className="self-center text-text/90">{p.text}</p>
              </m.li>
            ))}
          </m.ol>
        </div>
      </div>
    </section>
  )
}
