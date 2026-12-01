import { useCallback, useState } from 'react'
import { m } from 'motion/react'
import { Expand, Play } from 'lucide-react'
import { media } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import ImagePlaceholder from './ui/ImagePlaceholder'
import Lightbox from './ui/Lightbox'
import { staggerChild, staggerParent } from './ui/motionPresets'

// YouTube is only loaded after the visitor presses play (fast page, no tracking until then).
function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false)
  const id = video.youtubeId

  return (
    <article className="overflow-hidden rounded-card-lg bg-surface shadow-soft">
      <div className="relative aspect-video bg-primary-dark">
        {id && playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : id ? (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play video: ${video.title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            <PlayBadge />
          </button>
        ) : (
          <div className="absolute inset-0">
            <ImagePlaceholder alt="[ADD: YouTube video ID in content.js]" icon={Play} />
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-h3">{video.title}</h3>
        <p className="mt-2 text-text/80">{video.description}</p>
      </div>
    </article>
  )
}

function PlayBadge() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-surface text-primary-strong shadow-lift transition-transform duration-300 group-hover:scale-110">
        <Play size={26} className="ml-1" fill="currentColor" />
      </span>
    </span>
  )
}

export default function Media() {
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])

  return (
    <section id="media" aria-labelledby="media-title" className="section-pad bg-bg">
      <div className="container-page">
        <SectionTitle id="media-title" eyebrow={media.eyebrow} title={media.title} />

        {/* Video row only appears once documentaries are added in content.js */}
        {media.videos.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {media.videos.map((v, i) => <VideoCard key={i} video={v} />)}
          </div>
        )}

        <h3 className={`${media.videos.length > 0 ? 'mt-16' : 'mt-12'} text-h3`}>Gallery</h3>
        <m.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3"
        >
          {media.gallery.map((g, i) => (
            <m.li key={i} variants={staggerChild}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Open photo ${i + 1}: ${g.alt}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-card shadow-soft"
              >
                <span className="block h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <ImagePlaceholder src={g.src} alt={g.alt} tone={i % 2 ? 'leaf' : 'water'} />
                </span>
                <span aria-hidden="true" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-surface/90 text-primary-dark opacity-0 shadow-soft transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand size={16} />
                </span>
              </button>
            </m.li>
          ))}
        </m.ul>
      </div>

      <Lightbox items={media.gallery} index={index} onClose={close} onChange={setIndex} />
    </section>
  )
}
