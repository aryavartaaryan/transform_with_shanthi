import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Leaf } from '../components/icons'
import { siteConfig } from '../config/site'
import { images } from '../config/images'

const ease = [0.22, 1, 0.36, 1] as const

export default function HeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0d2b25]"
      aria-label="Introduction"
    >
      {/* Himalayan landscape backdrop from ananta repo with slow zoom */}
      <motion.img
        src={images.hero.landscape}
        alt="Golden sunrise illuminating snow-capped Himalayan peaks above a sea of clouds and pine forest"
        className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        initial={reduceMotion ? false : { scale: 1.12 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2.4, ease }}
        loading="eager"
        fetchPriority="high"
      />

      {/* Deep emerald-forest green gradient veil matching ananta theme */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,43,37,0.72)_0%,rgba(13,43,37,0.18)_38%,rgba(13,43,37,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,43,37,0.55)_0%,rgba(13,43,37,0)_55%)]"
      />

      {/* Content */}
      <div className="container-luxe relative z-10 pt-28 lg:pt-32">
        <div className="grid items-center gap-10 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-0">
          {/* Editorial text block */}
          <div className="max-w-2xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              <span className="inline-flex items-center gap-3 font-sans text-xs uppercase tracking-wide-4 text-[#f1ede3]/85">
                <Leaf className="h-4 w-4 text-[#dda96d]" />
                Therapist · Hypnotherapist · Life Mastery Coach
              </span>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.15 }}
              className="mt-6 font-display text-5xl font-medium leading-[1.04] tracking-tight text-[#f1ede3] text-balance sm:text-6xl lg:text-7xl"
            >
              Find Your Way Back
              <br />
              <span className="text-[#dda96d]">to Yourself.</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.3 }}
              className="mt-7 max-w-xl text-pretty font-sans text-lg leading-relaxed text-[#f1ede3]/85"
            >
              {siteConfig.brand.description}
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.45 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href={siteConfig.booking.discoveryCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-champagne px-9 py-5 font-sans text-sm font-semibold uppercase tracking-wide-2 text-[#0d2b25] transition-all duration-500 hover:bg-[#f1ede3] hover:shadow-[0_18px_40px_-14px_rgba(10,24,20,0.45)]"
              >
                Book a Discovery Call
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <Link
                to="/approach"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#f1ede3]/35 bg-[#0d2b25]/25 px-9 py-5 font-sans text-sm font-semibold uppercase tracking-wide-2 text-[#f1ede3] backdrop-blur-sm transition-all duration-500 hover:border-[#f1ede3] hover:bg-[#f1ede3]/10"
              >
                Explore My Approach
              </Link>
            </motion.div>
          </div>

          {/* Shanthi portrait — curved top arch frame matching ananta */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease, delay: 0.6 }}
            className="relative mx-auto hidden w-full max-w-[360px] lg:block"
          >
            <div className="relative overflow-hidden rounded-[180px_180px_2.5rem_2.5rem] border-[3px] border-[#f1ede3]/35 shadow-[0_20px_50px_rgba(10,24,20,0.38)]">
              <img
                src={images.about.portraitHero}
                alt="Shanthi Akula, therapist and life mastery coach"
                className="aspect-[4/5] w-full rounded-[177px_177px_37px_37px] object-cover object-[center_20%]"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="absolute -bottom-7 left-8 rounded-full border border-[#dda96d]/50 bg-[#F8F6F0]/[0.96] px-6 py-3 shadow-[0_14px_34px_-10px_rgba(10,24,20,0.45)] backdrop-blur-md">
              <p className="font-display text-lg font-medium leading-tight text-forest-deep">
                Shanthi Akula
              </p>
              <p className="mt-0.5 font-sans text-[0.65rem] font-semibold uppercase tracking-wide-3 text-[#B56852]">
                Healing · Empowerment · Growth
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={reduceMotion ? undefined : { opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.4 }}
        className="absolute inset-x-0 bottom-8 z-10 flex justify-center"
      >
        <span className="font-sans text-[0.65rem] uppercase tracking-wide-4 text-[#f1ede3]/65">
          Scroll
        </span>
        <span className="mt-3 block h-12 w-px animate-pulse bg-gradient-to-b from-[#dda96d] to-transparent" />
      </motion.div>
    </section>
  )
}
