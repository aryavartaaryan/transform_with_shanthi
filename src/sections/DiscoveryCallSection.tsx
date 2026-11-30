import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { ArrowRight, Check } from '../components/icons'
import { siteConfig } from '../config/site'
import { images } from '../config/images'

const whatToExpect = [
  'A warm, judgement-free conversation about where you are right now',
  'Clarity on what you need — and which path may serve you best',
  'A safe space to ask anything before you commit to a session',
  'A 30-minute gift of time, at no cost to you',
]

export default function DiscoveryCallSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-label="Book a discovery call"
      className="media-overlay relative flex items-center overflow-hidden py-28 sm:py-36"
    >
      <motion.img
        src={images.home.discoveryCall}
        alt="A peaceful lake at sunrise, soft golden light reflected on calm water"
        className="absolute inset-0 h-full w-full object-cover"
        initial={reduceMotion ? false : { scale: 1.12 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        loading="lazy"
      />

      <div className="container-luxe relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal light>
            <span className="eyebrow !text-champagne">Your First Step</span>
            <h2 className="heading-lg mt-5 text-4xl text-balance text-ivory sm:text-5xl">
              Your transformation begins with one gentle conversation.
            </h2>
            <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-ivory/80 sm:text-lg">
              Book a free 30-minute clarity call with Shanthi. There is no pressure and no
              expectation — only a dedicated space to understand where you are, what you are
              seeking, and how she can walk with you from here.
            </p>
          </Reveal>

          <Reveal light delay={0.15} className="mt-12">
            <div className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={siteConfig.booking.discoveryCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-champagne px-9 py-5 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest transition-all duration-500 hover:bg-ivory hover:shadow-2xl hover:shadow-espresso/40"
              >
                Book Your Free Discovery Call
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </div>
            <p className="mt-4 font-sans text-xs uppercase tracking-wide-3 text-ivory/60">
              30 minutes · Free · No obligation
            </p>
          </Reveal>
        </div>

        <Reveal light delay={0.25} className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
          {whatToExpect.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-2xl bg-espresso/40 p-5 backdrop-blur-sm">
              <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-champagne" />
              <p className="text-pretty font-sans text-sm text-ivory/85">{item}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
