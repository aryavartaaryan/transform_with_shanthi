import { useMemo, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from '../components/icons'
import { siteConfig } from '../config/site'

const ILLUSTRATION_SRC = '/assets/aistudio/Screenshot_2026-12-28_at_5.47.10_PM_cf267362.png'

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
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.mobile.trim()) {
    errors.mobile = 'Please enter your mobile number.'
  } else if (!/^[0-9+\-\s()]{7,20}$/.test(form.mobile.trim())) {
    errors.mobile = 'Please enter a valid mobile number.'
  }
  if (!form.message.trim()) errors.message = 'Please share a short message.'
  return errors
}

export default function BookCall() {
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
      const firstError = document.querySelector<HTMLElement>('[data-book-error="true"]')
      firstError?.focus()
      return
    }
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Prefill Calendly with the visitor's submitted name and email
  const calendlyDirectUrl = useMemo(() => {
    const params = new URLSearchParams()
    if (form.name.trim()) params.set('name', form.name.trim())
    if (form.email.trim()) params.set('email', form.email.trim())
    const qs = params.toString()
    return qs
      ? `${siteConfig.booking.discoveryCallUrl}?${qs}`
      : siteConfig.booking.discoveryCallUrl
  }, [form.name, form.email])

  const calendlyEmbedUrl = useMemo(() => {
    const params = new URLSearchParams({
      hide_gdpr_banner: '1',
      embed_type: 'Inline',
      background_color: 'fffdf9',
      text_color: '1e1c1a',
      primary_color: '263b32',
    })
    if (form.name.trim()) params.set('name', form.name.trim())
    if (form.email.trim()) params.set('email', form.email.trim())
    if (typeof window !== 'undefined' && window.location.hostname) {
      params.set('embed_domain', window.location.hostname)
    }
    return `${siteConfig.booking.discoveryCallUrl}?${params.toString()}`
  }, [form.name, form.email])

  const inputClass = (field: keyof FormState) =>
    `w-full bg-white px-4 py-2.5 font-sans text-[15px] text-[#1E1C1A] placeholder:text-[#9CA3AF] transition-shadow duration-200 focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'ring-1 ring-[#B56852] focus:ring-[#B56852]/50'
        : 'border border-black/[0.04] focus:ring-[#B56852]/35'
    }`

  return (
    <section
      aria-label="Contact Us and Discovery Call Booking"
      className="min-h-[100svh] bg-[#F3EEE3] pb-20 pt-28 md:pt-32 lg:flex lg:items-center lg:pt-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="contact-split"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 xl:gap-14"
            >
              {/* Left half: exact illustration cropped cleanly from the reference artwork */}
              <div className="relative mx-auto w-full max-w-[680px] overflow-hidden lg:mx-0">
                <div className="relative aspect-[1440/1596] w-full overflow-hidden">
                  <img
                    src={ILLUSTRATION_SRC}
                    alt="Life begins at the end of your comfort zone — signpost showing Comfort zone and Growth zone with a cyclist moving forward and Get in touch with us"
                    className="h-full w-[200%] max-w-none select-none object-cover object-left"
                    loading="eager"
                  />
                  {/* Seamless right-edge blend into page canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F3EEE3] to-transparent"
                  />
                </div>
              </div>

              {/* Right half: exact stacked bordered Contact Us form matching screenshot */}
              <div className="mx-auto w-full max-w-[440px] lg:mx-auto">
                {/* Header bar box */}
                <div className="border-[1.75px] border-[#1E1C1A] bg-[#E3D3C6] px-6 py-3 text-center">
                  <h1 className="font-['Pompiere',sans-serif] text-[3.2rem] font-normal leading-[1.05] tracking-[0.02em] text-[#1A1A1A] sm:text-[3.6rem]">
                    Contact Us
                  </h1>
                </div>

                {/* Form box */}
                <form
                  onSubmit={onSubmit}
                  noValidate
                  className="mt-2 border-[1.75px] border-[#1E1C1A] bg-[#F3EEE3] px-6 pb-8 pt-6 sm:px-8"
                >
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="book-name"
                        className="block font-['Pompiere',sans-serif] text-[1.65rem] leading-tight text-[#1A1A1A]"
                      >
                        Name: *
                      </label>
                      <input
                        id="book-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => onChange('name', e.target.value)}
                        placeholder="Name"
                        aria-invalid={Boolean(errors.name)}
                        data-book-error={Boolean(errors.name) || undefined}
                        className={`${inputClass('name')} mt-1`}
                      />
                      {errors.name && (
                        <p className="mt-1 font-sans text-xs text-[#9E4632]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="book-email"
                        className="block font-['Pompiere',sans-serif] text-[1.65rem] leading-tight text-[#1A1A1A]"
                      >
                        Email: *
                      </label>
                      <input
                        id="book-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => onChange('email', e.target.value)}
                        placeholder="Email"
                        aria-invalid={Boolean(errors.email)}
                        data-book-error={Boolean(errors.email) || undefined}
                        className={`${inputClass('email')} mt-1`}
                      />
                      {errors.email && (
                        <p className="mt-1 font-sans text-xs text-[#9E4632]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="book-mobile"
                        className="block font-['Pompiere',sans-serif] text-[1.65rem] leading-tight text-[#1A1A1A]"
                      >
                        Mobile: *
                      </label>
                      <input
                        id="book-mobile"
                        type="tel"
                        autoComplete="tel"
                        value={form.mobile}
                        onChange={(e) => onChange('mobile', e.target.value)}
                        placeholder="Mobile"
                        aria-invalid={Boolean(errors.mobile)}
                        data-book-error={Boolean(errors.mobile) || undefined}
                        className={`${inputClass('mobile')} mt-1`}
                      />
                      {errors.mobile && (
                        <p className="mt-1 font-sans text-xs text-[#9E4632]">{errors.mobile}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="book-message"
                        className="block font-['Pompiere',sans-serif] text-[1.65rem] leading-tight text-[#1A1A1A]"
                      >
                        Message: *
                      </label>
                      <textarea
                        id="book-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => onChange('message', e.target.value)}
                        placeholder="Message"
                        aria-invalid={Boolean(errors.message)}
                        data-book-error={Boolean(errors.message) || undefined}
                        className={`${inputClass('message')} mt-1 resize-y`}
                      />
                      {errors.message && (
                        <p className="mt-1 font-sans text-xs text-[#9E4632]">{errors.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex justify-center">
                    <button
                      type="submit"
                      className="rounded-full border-[1.75px] border-[#1E1C1A] bg-[#CFB3AC] px-9 py-2.5 font-sans text-[13px] font-medium uppercase tracking-[0.2em] text-[#1E1C1A] transition-colors duration-200 hover:bg-[#C3A39B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1C1A]"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="calendar-step"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-5xl"
            >
              {/* Top header strip matching the Contact Us card aesthetic */}
              <div className="border-[1.75px] border-[#1E1C1A] bg-[#E3D3C6] px-6 py-4 sm:flex sm:items-center sm:justify-between sm:px-8">
                <div>
                  <h1 className="font-['Pompiere',sans-serif] text-[2.4rem] leading-none tracking-[0.02em] text-[#1A1A1A] sm:text-[2.8rem]">
                    Choose Your Date &amp; Time Slot
                  </h1>
                  <p className="mt-1 font-sans text-sm text-[#1E1C1A]/75">
                    Thank you, <span className="font-semibold text-[#1E1C1A]">{form.name}</span>.
                    Select a convenient time below for your free 30-minute discovery call.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#1E1C1A] bg-[#F3EEE3] px-5 py-2 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#1E1C1A] transition-colors hover:bg-white sm:mt-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Edit Details
                </button>
              </div>

              {/* Embedded live Calendly date / time / slot picker */}
              <div className="mt-2 overflow-hidden border-[1.75px] border-[#1E1C1A] bg-[#FFFDF9]">
                <iframe
                  title="Schedule a Discovery Call with Shanthi Akula"
                  src={calendlyEmbedUrl}
                  className="h-[720px] w-full border-0 sm:h-[680px]"
                  loading="eager"
                />
              </div>

              {/* Subtle direct fallback link in case browser blocks third-party iframe */}
              <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
                <p className="font-sans text-xs text-[#1E1C1A]/65">
                  Confirmation email will be sent to <span className="font-medium text-[#1E1C1A]">{form.email}</span>.
                </p>
                <a
                  href={calendlyDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-forest underline underline-offset-4 transition-colors hover:text-[#B56852]"
                >
                  Calendar not loading? Open directly
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
