import { m, useReducedMotion } from 'motion/react'

// Fades content up once when it scrolls into view.
// With reduced motion it simply fades (no movement).
export default function Reveal({ as = 'div', delay = 0, y = 18, className = '', children, ...props }) {
  const reduce = useReducedMotion()
  const Tag = m[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduce ? 0.2 : 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Tag>
  )
}
