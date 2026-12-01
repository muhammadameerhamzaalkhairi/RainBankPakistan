import { m } from 'motion/react'
import { Info } from 'lucide-react'
import { about, site } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import Reveal from './ui/Reveal'
import { staggerChild, staggerParent } from './ui/motionPresets'
import Icon from './ui/Icon'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad bg-bg">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionTitle id="about-title" eyebrow={about.eyebrow} title={about.title} />
          <Reveal delay={0.1} className="space-y-4 text-lead text-text/85 lg:pt-10">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>

        {/* Uses: one panel, six items — not six separate cards */}
        <Reveal className="mt-14 rounded-card-xl bg-surface p-6 shadow-soft sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-h3">{about.usesTitle}</h3>
              <p className="mt-1 text-muted">{about.usesIntro}</p>
            </div>
          </div>

          <m.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3"
          >
            {about.uses.map((u) => (
              <m.li
                key={u.label}
                variants={staggerChild}
                className="ripple-hover flex items-center gap-3 rounded-card bg-water-soft/50 p-4 sm:gap-4 sm:p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface text-primary shadow-soft">
                  <Icon name={u.icon} size={20} />
                </span>
                <span className="font-medium leading-snug text-primary-dark">{u.label}</span>
              </m.li>
            ))}
          </m.ul>

          <p className="mt-8 flex items-start gap-3 rounded-card bg-leaf-soft px-5 py-4 text-eco-strong">
            <Info size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
            <span><strong className="font-semibold">Not for drinking.</strong> {site.nonDrinkingNote}</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
