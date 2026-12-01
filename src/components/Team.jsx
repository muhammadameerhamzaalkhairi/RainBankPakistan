import { m } from 'motion/react'
import { GraduationCap } from 'lucide-react'
import { ideasLab } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import Reveal from './ui/Reveal'
import { staggerChild, staggerParent } from './ui/motionPresets'

// "Prof. Dr. Noreen Saher" -> "NS" (titles are skipped)
const initials = (name) =>
  name.split(' ').filter((w) => w && !/^(Prof|Dr)\.$/.test(w)).slice(0, 2).map((w) => w[0]).join('')

// Photo if provided (set `photo` in content.js), otherwise soft initials.
function Avatar({ person, size = 'md' }) {
  const sizes = { lg: 'h-28 w-28 text-3xl sm:h-36 sm:w-36 sm:text-4xl', md: 'h-20 w-20 text-2xl', sm: 'h-16 w-16 text-xl' }
  if (person.photo) {
    return <img src={person.photo} alt={person.name} loading="lazy" decoding="async" className={`${sizes[size]} shrink-0 rounded-full object-cover ring-4 ring-surface`} />
  }
  return (
    <span aria-hidden="true" className={`${sizes[size]} grid shrink-0 place-items-center rounded-full bg-linear-to-br from-water-soft to-leaf-soft font-heading font-bold text-primary-dark ring-4 ring-surface`}>
      {initials(person.name)}
    </span>
  )
}

const card = 'rounded-card-lg bg-surface shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-glow'

export default function Team() {
  const [md, coMd, ...rest] = ideasLab.members
  const mentor = ideasLab.mentor

  return (
    <section id="team" aria-labelledby="team-title" className="section-pad bg-bg">
      <div className="container-page">
        <SectionTitle id="team-title" eyebrow={ideasLab.eyebrow} title={ideasLab.title} intro={ideasLab.intro} />

        {/* Mentor — featured */}
        <Reveal className={`mt-12 flex flex-col items-center gap-6 p-8 text-center sm:flex-row sm:p-10 sm:text-left ${card} bg-linear-to-br from-surface to-water-soft/60`}>
          <Avatar person={mentor} size="lg" />
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-leaf-soft px-3 py-1 text-sm font-semibold text-eco-strong">
              <GraduationCap size={16} aria-hidden="true" /> {mentor.role}
            </p>
            <h3 className="mt-3 text-h2">{mentor.name}</h3>
          </div>
        </Reveal>

        {/* Managing Director + Co-Managing Director */}
        <m.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-6 grid gap-6 md:grid-cols-2"
        >
          {[md, coMd].map((p) => (
            <m.li key={p.name} variants={staggerChild} className={`flex items-center gap-5 p-6 sm:p-8 ${card}`}>
              <Avatar person={p} />
              <div>
                <h3 className="text-h3">{p.name}</h3>
                <p className="mt-1 font-medium text-primary-strong">{p.role}</p>
              </div>
            </m.li>
          ))}
        </m.ul>

        {/* Everyone else, in the given order */}
        <m.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-6 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4"
        >
          {rest.map((p) => (
            <m.li key={p.name} variants={staggerChild} className={`flex flex-col items-center p-6 text-center ${card}`}>
              <Avatar person={p} size="sm" />
              <h3 className="mt-4 font-heading text-lg font-bold text-primary-dark">{p.name}</h3>
              <p className="mt-1 text-sm text-muted">{p.role}</p>
            </m.li>
          ))}
        </m.ul>
      </div>
    </section>
  )
}
