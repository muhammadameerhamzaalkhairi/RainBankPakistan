// Light CSS-only rain: ~26 thin drops falling at different speeds.
// Decorative only: hidden from screen readers and removed for reduced-motion users.

// Small deterministic "random" so drops look the same on every render
const rand = (i, seed) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453
  return x - Math.floor(x)
}

const DROPS = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i / 26) * 100 + rand(i, 1) * 3}%`,
  height: 14 + rand(i, 2) * 18,
  duration: 1.4 + rand(i, 3) * 1.4,
  delay: -rand(i, 4) * 3,
  opacity: 0.35 + rand(i, 5) * 0.45,
}))

export default function RainDrops({ className = '' }) {
  return (
    <div aria-hidden="true" className={`motion-decor pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {DROPS.map((d, i) => (
        <span
          key={i}
          className="absolute top-0 block w-[2px] rounded-full will-change-transform"
          style={{
            left: d.left,
            height: d.height,
            opacity: d.opacity,
            background: 'linear-gradient(to bottom, rgb(56 189 248 / 0), rgb(14 127 184 / 0.7))',
            animation: `rain-fall ${d.duration}s linear ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
