import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Check, Mail, Instagram, WhatsApp, ArrowRight } from '../components/icons'
import { siteConfig } from '../config/site'
import { images } from '../config/images'

interface FormState {
  name: string
  email: string
  mobile: string
  message: string
}

interface Errors {
  name?: string
  email?: string
  mobile?: string
  message?: string
}

const initialForm: FormState = { name: '', email: '', mobile: '', message: '' }

const validate = (form: FormState): Errors => {
  const errors: Errors = {}
  if (!form.name.trim()) errors.name = 'Please tell us your name.'
  if (!form.email.trim()) {
    errors.email = 'Please share your email so we can reply.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'This email address looks incomplete.'
  }
  if (!form.mobile.trim()) {
    errors.mobile = 'A mobile number helps us reach you easily.'
  } else if (!/^[0-9+\-\s()]{7,20}$/.test(form.mobile)) {
    errors.mobile = 'Please check the mobile number format.'
  }
  if (!form.message.trim()) errors.message = 'A short message helps us understand your enquiry.'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const reduceMotion = useReducedMotion()

  const onChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) {
      // Focus first errored field for accessibility
      const firstError = document.querySelector<HTMLElement>('[data-error="true"]')
      firstError?.focus()
      return
    }
    // No backend is configured for this site yet.
    // We do NOT simulate a successful submission — we show an honest
    // "message prepared" state with the details to send manually.
    setSubmitted(true)
  }

  const reset = () => {
    setForm(initialForm)
    setErrors({})
    setSubmitted(false)
  }

  const fieldClass = (field: keyof FormState) =>
    `w-full rounded-xl border bg-ivory px-5 py-4 font-sans text-sm text-espresso placeholder:text-espresso/40 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gold/50 ${
      errors[field] ? 'border-red-400' : 'border-beige focus:border-gold'
    }`

  return (
    <>
      <PageHero
        breadcrumb="Contact"
        eyebrow="Contact & Enquiries"
        title="A door is always open."
        description="Whatever brings you here — a question, a concern or the courage to take a first step — Shanthi would be honoured to hear from you."
        image={images.home.discoveryCall}
        alt="A peaceful lake at sunrise"
      />

      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left: invitation + channels */}
          <Reveal>
            <span className="eyebrow">We're Honored to Hear From You</span>
            <h2 className="heading-lg mt-5 text-3xl text-balance sm:text-4xl">
              Your decision to reach out is a courageous step toward your well-being.
            </h2>
            <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-espresso/75">
              Please fill in the form below to reach Shanthi and her team. For a faster response,
              you may also write directly or follow Shanthi's work on Instagram.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-beige/70 bg-ivory p-5 transition-all duration-300 hover:border-gold hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-sans text-xs uppercase tracking-wide-3 text-espresso/55">Email</p>
                  <p className="font-sans text-sm font-semibold text-forest">{siteConfig.contact.email}</p>
                </div>
              </a>

              {siteConfig.contact.whatsappUrl && (
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-beige/70 bg-ivory p-5 transition-all duration-300 hover:border-gold hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
                    <WhatsApp className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-sans text-xs uppercase tracking-wide-3 text-espresso/55">WhatsApp</p>
                    <p className="font-sans text-sm font-semibold text-forest">Reach out directly</p>
                  </div>
                </a>
              )}

              <a
                href={siteConfig.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-beige/70 bg-ivory p-5 transition-all duration-300 hover:border-gold hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-sans text-xs uppercase tracking-wide-3 text-espresso/55">Instagram</p>
                  <p className="font-sans text-sm font-semibold text-forest">
                    {siteConfig.social.instagram.handle}
                  </p>
                </div>
              </a>
            </div>

            {!siteConfig.contact.whatsappUrl && (
              <p className="mt-6 rounded-xl bg-sand/60 p-4 font-sans text-xs leading-relaxed text-espresso/60">
                <span className="font-semibold text-espresso/80">Note:</span> WhatsApp contact will be
                enabled once a verified number is confirmed and added to the site configuration.
              </p>
            )}
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.15}>
            <div className="card-surface p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    className="flex flex-col items-center py-12 text-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest text-ivory">
                      <Check className="h-8 w-8" />
                    </span>
                    <h3 className="heading-lg mt-6 text-3xl">Your message is ready.</h3>
                    <p className="mt-4 max-w-sm text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                      No automated delivery is connected yet, so nothing was sent automatically.
                      Please email your enquiry to{' '}
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-semibold text-forest underline underline-offset-4"
                      >
                        {siteConfig.contact.email}
                      </a>{' '}
                      using the details below.
                    </p>
                    <div className="mt-8 w-full rounded-xl bg-sand/60 p-6 text-left">
                      <dl className="space-y-3 font-sans text-sm">
                        <div className="flex justify-between gap-4">
                          <dt className="uppercase tracking-wide-2 text-espresso/55">Name</dt>
                          <dd className="font-semibold text-forest">{form.name}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="uppercase tracking-wide-2 text-espresso/55">Email</dt>
                          <dd className="font-semibold text-forest">{form.email}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="uppercase tracking-wide-2 text-espresso/55">Mobile</dt>
                          <dd className="font-semibold text-forest">{form.mobile}</dd>
                        </div>
                      </dl>
                      <p className="mt-5 border-t border-beige/70 pt-4 font-sans text-sm leading-relaxed text-espresso/75">
                        {form.message}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={reset}
                      className="btn-outline mt-8"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="font-sans text-xs font-semibold uppercase tracking-wide-2 text-forest">
                          Name <span className="text-gold">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => onChange('name', e.target.value)}
                          placeholder="Your name"
                          aria-invalid={Boolean(errors.name)}
                          data-error={Boolean(errors.name) || undefined}
                          className={`${fieldClass('name')} mt-2`}
                        />
                        {errors.name && (
                          <p className="mt-2 font-sans text-xs text-red-500">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="font-sans text-xs font-semibold uppercase tracking-wide-2 text-forest">
                          Email <span className="text-gold">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => onChange('email', e.target.value)}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          data-error={Boolean(errors.email) || undefined}
                          className={`${fieldClass('email')} mt-2`}
                        />
                        {errors.email && (
                          <p className="mt-2 font-sans text-xs text-red-500">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="mobile" className="font-sans text-xs font-semibold uppercase tracking-wide-2 text-forest">
                        Mobile <span className="text-gold">*</span>
                      </label>
                      <input
                        id="mobile"
                        type="tel"
                        value={form.mobile}
                        onChange={(e) => onChange('mobile', e.target.value)}
                        placeholder="Your mobile number"
                        aria-invalid={Boolean(errors.mobile)}
                        data-error={Boolean(errors.mobile) || undefined}
                        className={`${fieldClass('mobile')} mt-2`}
                      />
                      {errors.mobile && (
                        <p className="mt-2 font-sans text-xs text-red-500">{errors.mobile}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="message" className="font-sans text-xs font-semibold uppercase tracking-wide-2 text-forest">
                        Message <span className="text-gold">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => onChange('message', e.target.value)}
                        placeholder="Tell us a little about what brings you here…"
                        aria-invalid={Boolean(errors.message)}
                        data-error={Boolean(errors.message) || undefined}
                        className={`${fieldClass('message')} mt-2 resize-none`}
                      />
                      {errors.message && (
                        <p className="mt-2 font-sans text-xs text-red-500">{errors.message}</p>
                      )}
                    </div>

                    <button type="submit" className="btn-primary w-full">
                      Send Enquiry
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="text-center font-sans text-xs text-espresso/55">
                      Your details are viewed only to respond to your enquiry. See our{' '}
                      <a href={siteConfig.legal.privacy} className="underline underline-offset-4 hover:text-forest">
                        Privacy Policy
                      </a>
                      .
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
