// Small brand glyphs (lucide-react no longer ships brand logos).
const paths = {
  Facebook: <path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />,
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
    </g>
  ),
  LinkedIn: <path fill="currentColor" d="M4.5 9h3.2v10.5H4.5V9Zm1.6-5a1.8 1.8 0 1 1 0 3.7 1.8 1.8 0 0 1 0-3.7ZM9.8 9h3.1v1.4c.5-.9 1.6-1.7 3.3-1.7 3.4 0 4 2.2 4 5.1v5.7H17v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7v5.1H9.8V9Z" />,
  YouTube: (
    <g>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="currentColor" />
      <path d="m10.2 9.2 4.8 2.8-4.8 2.8V9.2Z" fill="var(--color-surface)" />
    </g>
  ),
}

export default function SocialIcon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  )
}
