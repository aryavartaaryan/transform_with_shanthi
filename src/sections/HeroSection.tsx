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
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0d2b25] md:min-h-[76vh] lg:min-h-[100svh]"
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
      <div className="container-luxe relative z-10 pt-24 sm:pt-28 lg:pt-32">
        <div className="grid items-center gap-10 pb-14 md:grid-cols-[1.18fr_0.82fr] md:gap-8 md:pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-0">
          {/* Editorial text block */}
          <div className="max-w-2xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              <span className="inline-flex items-center gap-2.5 font-sans text-[10px] uppercase tracking-[0.22em] text-[#f1ede3]/85 md:text-[10.5px] md:tracking-[0.18em] lg:gap-3 lg:text-xs lg:tracking-wide-4">
                <Leaf className="h-3.5 w-3.5 shrink-0 text-[#dda96d] sm:h-4 sm:w-4" />
                Therapist · Hypnotherapist · Life Mastery Coach
              </span>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.15 }}
              className="mt-4 font-display text-[2.65rem] font-medium leading-[1.04] tracking-tight text-[#f1ede3] text-balance sm:mt-6 sm:text-5xl md:text-[3.1rem] lg:text-7xl"
            >
              Find Your Way Back
              <br />
              <span className="text-[#dda96d]">to Yourself.</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.3 }}
              className="mt-4 max-w-xl text-pretty font-sans text-[0.95rem] leading-relaxed text-[#f1ede3]/85 sm:mt-6 md:text-[0.98rem] lg:mt-7 lg:text-lg"
            >
              {siteConfig.brand.description}
            </motion.p>

            {/* Sleek buttons: compact stacked on mobile, clean aligned stack on tablet, side-by-side on desktop */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.45 }}
              className="mt-7 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 md:flex-col md:items-start md:gap-3 lg:mt-10 lg:flex-row lg:flex-wrap lg:items-center lg:gap-3.5 xl:flex-nowrap xl:gap-4"
            >
              <Link
                to="/book-call"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-champagne px-6 py-3 font-sans text-[11.5px] font-semibold uppercase tracking-[0.15em] text-[#0d2b25] transition-all duration-500 hover:bg-[#f1ede3] hover:shadow-[0_18px_40px_-14px_rgba(10,24,20,0.45)] sm:px-7 sm:py-3.5 lg:gap-3 lg:px-7 lg:py-4 lg:text-[13px] lg:tracking-[0.14em] xl:px-8 xl:py-5 xl:text-sm xl:tracking-wide-2"
              >
                Book a 30 Min Clarity Call
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-500 group-hover:translate-x-1 lg:h-4 lg:w-4" />
              </Link>
              <Link
                to="/approach"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#f1ede3]/35 bg-[#0d2b25]/25 px-6 py-3 font-sans text-[11.5px] font-semibold uppercase tracking-[0.15em] text-[#f1ede3] backdrop-blur-sm transition-all duration-500 hover:border-[#f1ede3] hover:bg-[#f1ede3]/10 sm:px-7 sm:py-3.5 lg:gap-3 lg:px-7 lg:py-4 lg:text-[13px] lg:tracking-[0.14em] xl:px-8 xl:py-5 xl:text-sm xl:tracking-wide-2"
              >
                Discover My Approach
              </Link>
            </motion.div>
          </div>

          {/* Shanthi portrait — below on mobile, side-by-side arch on tablet & desktop */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 36 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease, delay: 0.55 }}
            className="relative mx-auto mt-2 w-full max-w-[240px] sm:max-w-[260px] md:mt-0 md:max-w-[270px] lg:max-w-sm"
          >
            <div className="relative overflow-hidden rounded-[120px_120px_1.75rem_1.75rem] border-[3px] border-[#f1ede3]/35 shadow-[0_20px_50px_rgba(10,24,20,0.38)] sm:rounded-[130px_130px_2rem_2rem] md:rounded-[135px_135px_2rem_2rem] lg:rounded-[192px_192px_2.5rem_2.5rem]">
              <img
                src={images.about.portraitHero}
                alt="Shanthi Akula, therapist and life mastery coach"
                className="aspect-[3/4] w-full rounded-[117px_117px_25px_25px] object-cover object-[center_20%] sm:rounded-[127px_127px_29px_29px] md:rounded-[132px_132px_29px_29px] lg:rounded-[189px_189px_37px_37px]"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-2xl border border-white/90 bg-gradient-to-br from-white/[0.68] via-white/[0.52] to-white/[0.42] px-3.5 py-2 shadow-[0_12px_32px_-10px_rgba(6,22,18,0.30),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-150 md:-left-4 md:bottom-4 md:translate-x-0 lg:px-4 lg:py-2.5">
              <p className="flex items-center justify-center gap-1.5 whitespace-nowrap font-sans text-[0.54rem] font-semibold uppercase tracking-[0.16em] text-[#1f4d43] md:justify-start lg:text-[0.58rem]">
                <span aria-hidden="true" className="text-[0.6rem] text-[#b47b34]">
                  ✦
                </span>
                Shanthi Akula
              </p>
              <p className="mt-0.5 whitespace-nowrap text-center font-sans text-[0.76rem] font-medium leading-tight text-[#0c2620] md:text-left lg:text-[0.84rem]">
                Therapist · Coach · Healer
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue — desktop only */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={reduceMotion ? undefined : { opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.4 }}
        className="absolute inset-x-0 bottom-8 z-10 hidden justify-center lg:flex"
      >
        <span className="font-sans text-[0.65rem] uppercase tracking-wide-4 text-[#f1ede3]/65">
          Scroll
        </span>
        <span className="mt-3 block h-12 w-px animate-pulse bg-gradient-to-b from-[#dda96d] to-transparent" />
      </motion.div>
    </section>
  )
}
