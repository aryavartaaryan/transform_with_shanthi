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
      className="media-overlay relative flex min-h-[100svh] items-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Cinematic landscape backdrop with slow zoom */}
      <motion.img
        src={images.hero.landscape}
        alt="A majestic mountain landscape at dawn, golden sunlight breaking over still water"
        className="absolute inset-0 h-full w-full object-cover"
        initial={reduceMotion ? false : { scale: 1.12 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2.4, ease }}
        loading="eager"
        fetchPriority="high"
      />
      {/* Warm light gradient for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/45 to-espresso/15" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-espresso/90 to-transparent" />

      {/* Content */}
      <div className="container-luxe relative z-10 pt-24">
        <div className="grid items-center gap-10 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-0">
          {/* Editorial text block */}
          <div className="max-w-2xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              <span className="inline-flex items-center gap-3 font-sans text-xs uppercase tracking-wide-4 text-champagne">
                <Leaf className="h-4 w-4" />
                Therapist · Hypnotherapist · Life Mastery Coach
              </span>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.15 }}
              className="mt-6 font-display text-5xl font-medium leading-[1.04] tracking-tight text-ivory text-balance sm:text-6xl lg:text-7xl"
            >
              Find Your Way Back
              <br />
              <span className="text-champagne">to Yourself.</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.3 }}
              className="mt-7 max-w-xl text-pretty font-sans text-lg leading-relaxed text-ivory/85"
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
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-champagne px-9 py-5 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest transition-all duration-500 hover:bg-ivory hover:shadow-2xl hover:shadow-espresso/40"
              >
                Book a Discovery Call
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <Link
                to="/approach"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-ivory/40 px-9 py-5 font-sans text-sm font-semibold uppercase tracking-wide-2 text-ivory backdrop-blur-sm transition-all duration-500 hover:border-ivory hover:bg-ivory/10"
              >
                Explore My Approach
              </Link>
            </motion.div>
          </div>

          {/* Shanthi portrait — central personal-brand element */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease, delay: 0.6 }}
            className="relative mx-auto hidden w-full max-w-sm lg:block"
          >
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-champagne/40 to-transparent blur-xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] ring-1 ring-ivory/30 shadow-2xl shadow-espresso/60">
              <img
                src={images.about.portraitHero}
                alt="Shanthi Akula, therapist and life mastery coach"
                className="aspect-[3/4] w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="absolute -bottom-7 left-8 rounded-full bg-forest-deep/80 px-6 py-3 backdrop-blur-md">
              <p className="font-display text-lg text-ivory">Shanthi Akula</p>
              <p className="font-sans text-[0.65rem] uppercase tracking-wide-3 text-champagne">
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
        <span className="font-sans text-[0.65rem] uppercase tracking-wide-4 text-ivory/60">
          Scroll
        </span>
        <span className="mt-3 block h-12 w-px animate-pulse bg-gradient-to-b from-champagne to-transparent" />
      </motion.div>
    </section>
  )
}
