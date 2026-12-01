import { contact, footer, nav, site } from '../data/content'
import Logo from './ui/Logo'
import SocialIcon from './ui/SocialIcon'

export default function Footer() {
  // Demo mode shows every icon (as non-links); otherwise only socials with a real link
  const socials = contact.demo ? contact.socials : contact.socials.filter((s) => s.href)

  return (
    <footer className="border-t border-primary/10 bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[34ch] font-heading text-lg font-semibold text-primary-dark">{site.tagline}</p>
          <p className="mt-2 text-sm text-muted">{site.initiativeLine}</p>
          <p className="mt-4 text-sm text-text/80">
            {contact.email}<br />{contact.phone}
          </p>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-2" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.name}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in a new tab)`}
                      className="grid h-11 w-11 place-items-center rounded-full bg-water-soft text-primary-dark hover:bg-primary-strong hover:text-white">
                      <SocialIcon name={s.name} />
                    </a>
                  ) : (
                    <span title={s.name} className="grid h-11 w-11 place-items-center rounded-full bg-water-soft text-primary-dark">
                      <SocialIcon name={s.name} />
                      <span className="sr-only">{s.name}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-primary-dark" style={{ fontFamily: 'var(--font-body)' }}>Quick links</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-6">
            {nav.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="flex min-h-11 items-center text-text/80 hover:text-primary-strong">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-primary/10">
        {/* extra bottom space on phones so the corner tank never covers this line */}
        <p className="container-page pt-5 pb-24 text-sm text-muted sm:pb-5 sm:pr-28">{footer.copyright}</p>
      </div>
    </footer>
  )
}
