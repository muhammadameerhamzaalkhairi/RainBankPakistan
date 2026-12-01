import { useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react'
import { contact } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import Reveal from './ui/Reveal'
import Button from './ui/Button'
import Icon from './ui/Icon'
import SocialIcon from './ui/SocialIcon'

const empty = { name: '', email: '', interest: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name (at least 2 letters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email, like name@example.com.'
  if (!v.interest) e.interest = 'Choose how you would like to get involved.'
  if (v.message.trim().length < 10) e.message = 'Write a short message (at least 10 characters).'
  return e
}

const isPlaceholder = (s) => !s || s.startsWith('[ADD')

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState({})
  const [sent, setSent] = useState(false)
  // 'idle' | 'sending' | 'error' | 'not-connected'
  const [status, setStatus] = useState('idle')
  const formRef = useRef(null)
  const statusRef = useRef(null)
  const successRef = useRef(null)
  const reduce = useReducedMotion()

  const errors = validate(values)
  const showError = (f) => touched[f] && errors[f]

  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  const blur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }))

  async function submit(e) {
    e.preventDefault()
    if (status === 'sending') return
    setTouched({ name: true, email: true, interest: true, message: true })
    const first = Object.keys(empty).find((f) => errors[f])
    if (first) {
      formRef.current.elements[first].focus()
      return
    }

    // Never claim a real send unless the message really went out.
    if (!contact.formEndpoint) {
      if (contact.demo) {
        setStatus('demo') // presentation mode: success screen that says it is a demo
        setSent(true)
        return
      }
      setStatus('not-connected')
      setTimeout(() => statusRef.current?.focus(), 0)
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('idle')
      setSent(true) // focus moves to the success heading once it has animated in
    } catch {
      setStatus('error') // the visitor's text stays in the form so they can retry
      setTimeout(() => statusRef.current?.focus(), 0)
    }
  }

  function reset() {
    setValues(empty)
    setTouched({})
    setStatus('idle')
    setSent(false)
  }

  const fieldBase =
    'mt-2 block w-full rounded-2xl border bg-surface px-4 py-3 text-text placeholder:text-muted/70 transition-colors focus:outline-none focus-visible:outline-none focus:ring-4'
  const fieldState = (f) =>
    showError(f) ? 'border-red-600 focus:ring-red-600/15' : 'border-primary/20 hover:border-primary/40 focus:border-primary-strong focus:ring-aqua/25'

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad bg-leaf-soft">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Left: ways to help + details */}
        <div>
          <SectionTitle id="contact-title" eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />

          <Reveal as="ul" delay={0.05} className="mt-8 grid gap-3">
            {contact.ways.map((w) => (
              <li key={w.title} className="flex items-center gap-4 rounded-card bg-surface/80 p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-leaf-soft text-eco-strong">
                  <Icon name={w.icon} size={20} />
                </span>
                <div>
                  <p className="font-heading font-bold text-primary-dark">{w.title}</p>
                  <p className="text-sm text-text/80">{w.text}</p>
                </div>
              </li>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-8 space-y-3 text-text/85">
            {/* In demo mode the details are plain text, so nobody emails/calls a made-up address */}
            <ContactLine icon={Mail} value={contact.email} href={!contact.demo && !isPlaceholder(contact.email) ? `mailto:${contact.email}` : null} />
            <ContactLine icon={Phone} value={contact.phone} href={!contact.demo && !isPlaceholder(contact.phone) ? `tel:${contact.phone.replace(/\s/g, '')}` : null} />
            <ContactLine icon={MapPin} value={contact.address} />

            <ul className="flex flex-wrap gap-2 pt-3" aria-label="Social media">
              {contact.socials.map((s) => (
                <li key={s.name}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in a new tab)`}
                      className="grid h-11 w-11 place-items-center rounded-full bg-surface text-primary-dark shadow-soft transition-colors hover:bg-primary-strong hover:text-white">
                      <SocialIcon name={s.name} />
                    </a>
                  ) : (
                    <span
                      title={contact.demo ? s.name : `[ADD: ${s.name} link]`}
                      className={`grid h-11 w-11 place-items-center rounded-full ${contact.demo ? 'bg-surface text-primary-dark shadow-soft' : 'bg-surface/60 text-primary-dark/40'}`}
                    >
                      <SocialIcon name={s.name} />
                      <span className="sr-only">{s.name} link coming soon</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={0.1} className="h-full rounded-card-xl bg-surface p-6 shadow-soft sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <m.div
                key="sent"
                initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                onAnimationComplete={() => successRef.current?.focus()}
                className="flex h-full min-h-[26rem] flex-col items-center justify-center text-center"
                role="status"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-leaf-soft text-eco-strong">
                  <CheckCircle2 size={32} aria-hidden="true" />
                </span>
                <h3 ref={successRef} tabIndex={-1} className="mt-5 text-h3 outline-none">
                  {status === 'demo' ? 'Thank you!' : 'Message sent'}
                </h3>
                <p className="mt-2 max-w-[40ch] text-text/85">
                  {status === 'demo' ? contact.demoSuccessMessage : contact.successMessage}
                </p>
                <Button variant="secondary" className="mt-6" onClick={reset}>Send another message</Button>
              </m.div>
            ) : (
              <m.form
                key="form"
                ref={formRef}
                onSubmit={submit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                aria-labelledby="form-title"
              >
                <h3 id="form-title" className="text-h3">Send us a message</h3>
                <p className="mt-1 text-sm text-muted">All fields are required.</p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Your name" name="name" error={showError('name')}>
                    <input id="name" name="name" autoComplete="name" value={values.name} onChange={change} onBlur={blur}
                      aria-invalid={!!showError('name')} aria-describedby={showError('name') ? 'name-error' : undefined}
                      className={`${fieldBase} ${fieldState('name')}`} />
                  </Field>
                  <Field label="Email" name="email" error={showError('email')}>
                    <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={change} onBlur={blur}
                      aria-invalid={!!showError('email')} aria-describedby={showError('email') ? 'email-error' : undefined}
                      className={`${fieldBase} ${fieldState('email')}`} />
                  </Field>
                </div>

                <Field label="I would like to" name="interest" error={showError('interest')} className="mt-5">
                  <select id="interest" name="interest" value={values.interest} onChange={change} onBlur={blur}
                    aria-invalid={!!showError('interest')} aria-describedby={showError('interest') ? 'interest-error' : undefined}
                    className={`${fieldBase} ${fieldState('interest')} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2220%22 height=%2220%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230A4F7A%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-12`}>
                    <option value="">Choose one…</option>
                    {contact.formInterests.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </Field>

                <Field label="Message" name="message" error={showError('message')} className="mt-5">
                  <textarea id="message" name="message" rows={5} value={values.message} onChange={change} onBlur={blur}
                    aria-invalid={!!showError('message')} aria-describedby={showError('message') ? 'message-error' : undefined}
                    className={`${fieldBase} ${fieldState('message')} resize-y`} />
                </Field>

                {(status === 'error' || status === 'not-connected') && (
                  <p
                    ref={statusRef}
                    tabIndex={-1}
                    role="alert"
                    className="mt-6 flex items-start gap-3 rounded-2xl border border-red-600/30 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 outline-none"
                  >
                    <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                    {status === 'error' ? contact.errorMessage : contact.notConnectedMessage}
                  </p>
                )}

                <Button className="mt-7 w-full sm:w-auto" type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                  {status === 'sending' ? (
                    <><Loader2 size={18} aria-hidden="true" className="animate-spin" /> Sending…</>
                  ) : 'Send message'}
                </Button>
              </m.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, name, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="text-sm font-semibold text-primary-dark">{label}</label>
      {children}
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}
    </div>
  )
}

function ContactLine({ icon: IconCmp, value, href }) {
  const content = (
    <>
      <IconCmp size={18} aria-hidden="true" className="shrink-0 text-eco-strong" />
      <span>{value}</span>
    </>
  )
  return href ? (
    <a href={href} className="flex min-h-11 items-center gap-3 font-medium hover:underline">{content}</a>
  ) : (
    <p className="flex min-h-11 items-center gap-3">{content}</p>
  )
}
