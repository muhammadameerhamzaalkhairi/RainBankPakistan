import Reveal from './Reveal'

// Section heading: small label, H2, optional intro. Left-aligned by default.
export default function SectionTitle({ id, eyebrow, title, intro, align = 'left' }) {
  const center = align === 'center'
  return (
    <Reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-eco-strong">
          <svg width="10" height="13" viewBox="0 0 10 13" aria-hidden="true">
            <path d="M5 0S0 5.6 0 8.2a5 5 0 0 0 10 0C10 5.6 5 0 5 0Z" fill="currentColor" />
          </svg>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-h2">{title}</h2>
      {intro && <p className="mt-4 text-lead text-muted">{intro}</p>}
    </Reveal>
  )
}
