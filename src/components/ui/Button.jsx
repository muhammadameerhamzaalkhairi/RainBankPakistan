import { useState } from 'react'

const variants = {
  primary:
    'bg-primary-strong text-white shadow-soft hover:bg-primary-dark hover:shadow-lift',
  secondary:
    'bg-surface/80 text-primary-dark ring-1 ring-primary/25 hover:ring-primary/60 hover:bg-surface',
}

// Button (or link when `href` is given) with a water-ripple on click.
export default function Button({ href, variant = 'primary', className = '', children, onPointerDown, ...props }) {
  const [ripples, setRipples] = useState([])

  function addRipple(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2.2
    const ripple = { id: Date.now(), x: e.clientX - rect.left, y: e.clientY - rect.top, size }
    setRipples((r) => [...r, ripple])
    setTimeout(() => setRipples((r) => r.filter((x) => x.id !== ripple.id)), 650)
    onPointerDown?.(e)
  }

  const classes =
    'relative inline-flex min-h-12 whitespace-nowrap items-center justify-center gap-2 overflow-hidden rounded-full px-6 ' +
    'font-heading text-[0.975rem] font-semibold transition-[background-color,box-shadow,color] duration-300 ' +
    'disabled:cursor-wait disabled:opacity-75 ' +
    `${variants[variant]} ${className}`

  const content = (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className={`pointer-events-none absolute rounded-full ${variant === 'primary' ? 'bg-white/45' : 'bg-aqua/30'}`}
          style={{ left: r.x, top: r.y, width: r.size, height: r.size, animation: 'ripple 0.65s var(--ease-water) forwards' }}
        />
      ))}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  )

  return href ? (
    <a href={href} className={classes} onPointerDown={addRipple} {...props}>{content}</a>
  ) : (
    <button type="button" className={classes} onPointerDown={addRipple} {...props}>{content}</button>
  )
}
