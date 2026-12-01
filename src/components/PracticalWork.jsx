import { m } from 'motion/react'
import { MapPin } from 'lucide-react'
import { practicalWork, site } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import Reveal from './ui/Reveal'
import Icon from './ui/Icon'
import ImagePlaceholder from './ui/ImagePlaceholder'
import { staggerChild, staggerParent } from './ui/motionPresets'

export default function PracticalWork() {
  const [before, after, extra] = practicalWork.images

  return (
    <section id="practical-work" aria-labelledby="work-title" className="section-pad bg-water-soft">
      <div className="container-page grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
        {/* Story */}
        <div>
          <SectionTitle id="work-title" eyebrow={practicalWork.eyebrow} title={practicalWork.title} />
          <Reveal delay={0.05} className="mt-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-primary-dark shadow-soft">
              <MapPin size={16} aria-hidden="true" className="text-eco" />
              {practicalWork.location}
            </p>
            <p className="mt-6 text-lead text-text/85">{practicalWork.summary}</p>
          </Reveal>

          {/* Collect → Store → Grow (a real sequence, so it is numbered) */}
          <m.ol
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="relative mt-10 grid gap-3"
            aria-label={`How the ${practicalWork.project} was watered`}
          >
            {/* thin connector between the three steps */}
            <span aria-hidden="true" className="absolute bottom-10 left-[2.6rem] top-10 w-0.5 bg-eco/25" />
            {practicalWork.story.map((s, i) => (
              <m.li key={s.label} variants={staggerChild} className="relative flex items-center gap-4 rounded-card bg-surface p-4 shadow-soft sm:p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-leaf-soft text-eco-strong">
                  <Icon name={s.icon} size={20} />
                </span>
                <div>
                  <p className="font-heading font-bold text-primary-dark">
                    <span className="text-eco-strong">{i + 1}.</span> {s.label}
                  </p>
                  <p className="text-sm text-text/80">{s.text}</p>
                </div>
              </m.li>
            ))}
          </m.ol>

          <p className="mt-6 text-sm text-muted">{site.nonDrinkingNote}</p>
        </div>

        {/* Before / After */}
        <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
          {[{ img: before, tag: 'Before', tone: 'water' }, { img: after, tag: 'After', tone: 'leaf' }].map(({ img, tag, tone }) => (
            <figure key={tag} className="m-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-card-lg shadow-soft">
                <ImagePlaceholder src={img.src} alt={img.alt} tone={tone} />
                <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-soft ${tag === 'After' ? 'bg-eco-strong text-white' : 'bg-surface text-primary-dark'}`}>
                  {tag}
                </span>
              </div>
              <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>
            </figure>
          ))}
          <figure className="col-span-2 m-0">
            <div className="aspect-[16/7] overflow-hidden rounded-card-lg shadow-soft">
              <ImagePlaceholder src={extra.src} alt={extra.alt} />
            </div>
            <figcaption className="mt-2 text-sm text-muted">{extra.caption}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
