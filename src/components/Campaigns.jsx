import { m } from 'motion/react'
import { CalendarDays, MapPin } from 'lucide-react'
import { campaigns } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import Icon from './ui/Icon'
import ImagePlaceholder from './ui/ImagePlaceholder'
import { staggerChild, staggerParent } from './ui/motionPresets'

export default function Campaigns() {
  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="section-pad bg-bg">
      <div className="container-page">
        <SectionTitle id="campaigns-title" eyebrow={campaigns.eyebrow} title={campaigns.title} intro={campaigns.intro} />

        <m.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {campaigns.items.map((c, i) => (
            <m.li
              key={i}
              variants={staggerChild}
              className="ripple-hover group flex flex-col rounded-card-lg bg-surface shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-t-card-lg">
                <ImagePlaceholder src={c.image} alt={c.alt || `${c.title} photo`} label="[ADD: campaign photo]" tone={i % 2 ? 'leaf' : 'water'} />
                <span className="absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-full bg-surface text-primary shadow-soft">
                  <Icon name={c.icon} size={18} />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-h3">{c.title}</h3>
                <ul className="mt-3 space-y-1 text-sm text-muted">
                  <li className="flex items-center gap-2"><CalendarDays size={15} aria-hidden="true" /> {c.date}</li>
                  <li className="flex items-center gap-2"><MapPin size={15} aria-hidden="true" /> {c.place}</li>
                </ul>
                <p className="mt-4 text-text/85">{c.text}</p>
              </div>
            </m.li>
          ))}
        </m.ul>
      </div>
    </section>
  )
}
