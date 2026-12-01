import { ImageIcon } from 'lucide-react'

// Shows a real photo when `src` is set; otherwise a soft illustrated placeholder
// with the [ADD: ...] note visible, so it is obvious where a photo belongs.
export default function ImagePlaceholder({ src, alt, label, className = '', tone = 'water', icon: IconCmp = ImageIcon }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} />
  }
  const bg = tone === 'leaf'
    ? 'from-leaf-soft to-[#cdeedd]'
    : 'from-water-soft to-[#cfe9f7]'
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-linear-to-br ${bg} ${className}`}>
      {/* soft hills illustration */}
      <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <path d="M0 230 C 80 190, 160 200, 240 225 S 360 250, 400 220 V300 H0Z" fill="var(--color-eco)" opacity=".18" />
        <path d="M0 260 C 100 235, 200 245, 280 262 S 380 270, 400 258 V300 H0Z" fill="var(--color-primary)" opacity=".14" />
      </svg>
      <span className="relative flex max-w-[85%] flex-col items-center gap-2 text-center text-sm font-medium text-primary-dark">
        <IconCmp size={22} aria-hidden="true" />
        {label || alt}
      </span>
    </div>
  )
}
