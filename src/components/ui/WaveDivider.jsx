// Animated wave between two sections.
// `from` = background class of the section above, `to` = fill color (CSS var) of the section below.
const WAVE =
  'M0 40 C 150 10, 300 10, 450 40 S 750 70, 900 40 S 1200 10, 1350 40 S 1650 70, 1800 40 V 80 H 0 Z'

export default function WaveDivider({ from = 'bg-bg', to = 'var(--color-surface)', flip = false }) {
  return (
    <div aria-hidden="true" className={`relative h-14 overflow-hidden sm:h-20 ${from} ${flip ? 'rotate-180' : ''}`}>
      {/* back layer: lighter, slower */}
      <svg className="animate-wave-slow absolute bottom-0 left-0 h-full w-[200%] opacity-50" viewBox="0 0 1800 80" preserveAspectRatio="none">
        <path d={WAVE} fill={to} />
      </svg>
      {/* front layer */}
      <svg className="animate-wave absolute bottom-0 left-0 h-[85%] w-[200%]" viewBox="0 0 1800 80" preserveAspectRatio="none">
        <path d={WAVE} fill={to} />
      </svg>
    </div>
  )
}
