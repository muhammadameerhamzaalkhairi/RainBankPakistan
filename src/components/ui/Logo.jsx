import { useId } from 'react'

// Water-drop mark + wordmark. Used in the navbar and footer.
export default function Logo({ className = '' }) {
  const gid = useId() // unique gradient id per instance (navbar + footer)
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="28" height="34" viewBox="0 0 32 38" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-aqua)" />
            <stop offset="1" stopColor="var(--color-primary-dark)" />
          </linearGradient>
        </defs>
        <path d="M16 1S3 15.6 3 24a13 13 0 0 0 26 0C29 15.6 16 1 16 1Z" fill={`url(#${gid})`} />
        <path d="M10 25a6 6 0 0 0 6 6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity=".85" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[1.05rem] font-bold text-primary-dark">Rain Bank</span>
        <span className="mt-0.5 text-[0.72rem] font-medium tracking-wide text-muted">Pakistan</span>
      </span>
    </span>
  )
}
