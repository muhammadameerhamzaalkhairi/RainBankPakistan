import { site } from '../data/content'
import Reveal from './ui/Reveal'
import RainDrops from './ui/RainDrops'

// Closing banner with the core message.
export default function CoreMessage() {
  return (
    <section aria-labelledby="core-title" className="relative isolate overflow-hidden bg-linear-to-br from-primary-strong to-primary-dark py-20 text-white sm:py-28">
      <RainDrops className="-z-10 opacity-40" />
      <div className="container-page text-center">
        <Reveal>
          <svg aria-hidden="true" width="34" height="44" viewBox="0 0 20 25" className="mx-auto mb-6 text-aqua">
            <path d="M10 0S0 11.2 0 16a10 10 0 0 0 20 0C20 11.2 10 0 10 0Z" fill="currentColor" />
          </svg>
          <h2 id="core-title" className="mx-auto max-w-[22ch] text-h2 text-white">“{site.coreMessage}”</h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-lead text-white/95">{site.coreMessageBody}</p>
        </Reveal>
      </div>
    </section>
  )
}
