import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from '../components/icons'
import { images } from '../config/images'

export default function NotFound() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="media-overlay relative flex min-h-[80vh] items-center justify-center overflow-hidden text-center">
      <motion.img
        src={images.home.selfDiscovery}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        initial={reduceMotion ? false : { scale: 1.12 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        loading="lazy"
      />
      <div className="container-luxe relative z-10 py-32">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          className="eyebrow !text-champagne"
        >
          404
        </motion.p>
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="heading-xl mt-5 text-5xl text-balance text-ivory sm:text-6xl"
        >
          This path leads somewhere beautiful — just not here.
        </motion.h1>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="mx-auto mt-6 max-w-xl text-pretty font-sans text-base leading-relaxed text-ivory/85"
        >
          The page you are looking for may have moved, or the journey may not yet have a
          destination. Let us guide you back to familiar ground.
        </motion.p>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link to="/" className="btn-light">
            Return Home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-ivory/40 px-8 py-4 font-sans text-sm font-semibold uppercase tracking-wide-2 text-ivory backdrop-blur-sm transition-all duration-500 hover:border-ivory hover:bg-ivory/10"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
