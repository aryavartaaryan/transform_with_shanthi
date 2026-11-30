import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { images } from '../config/images'

const themes = [
  { title: 'Self-Awareness', text: 'Seeing yourself clearly — your patterns, your needs and the quiet truths you have always carried.' },
  { title: 'Personal Growth', text: 'Turning every experience, difficult ones included, into ground for deeper growth.' },
  { title: 'Inner Exploration', text: 'A gentle, courageous journey into your inner world — at a pace that always feels safe.' },
  { title: 'Emotional Resilience', text: 'Building the inner strength to meet life\'s storms with calm, clarity and grace.' },
  { title: 'Meaningful Change', text: 'Moving from survival to a life designed by your own values, desires and authentic self.' },
]

export default function SelfDiscoverySection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-label="The power of self-discovery"
      className="media-overlay relative flex flex-col justify-center overflow-hidden py-28 sm:py-36"
    >
      <motion.img
        src={images.home.selfDiscovery}
        alt="Majestic sunrise over a mountain ridge, golden light rolling across the peaks"
        className="absolute inset-0 h-full w-full object-cover"
        initial={reduceMotion ? false : { scale: 1.15 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        loading="lazy"
      />

      <div className="container-luxe relative z-10">
        <Reveal light className="max-w-3xl">
          <span className="eyebrow !text-champagne">The Power of Self-Discovery</span>
          <h2 className="heading-lg mt-5 text-4xl text-balance text-ivory sm:text-5xl">
            The most beautiful journey you will ever take is the one that leads inward.
          </h2>
          <p className="mt-6 max-w-2xl text-pretty font-sans text-base leading-relaxed text-ivory/80 sm:text-lg">
            Every mountain is climbed one step at a time. Every river finds its way because it never
            stops moving. Self-discovery is the same — a quiet, steady, profound return to who you
            truly are, and to the life that is genuinely yours to live.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          {themes.map((t, i) => (
            <Reveal
              key={t.title}
              delay={i * 0.1}
              light
              className="border-l border-champagne/30 pl-6"
            >
              <span className="font-sans text-xs font-semibold uppercase tracking-wide-3 text-champagne">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-xl text-ivory">{t.title}</h3>
              <p className="mt-2 text-pretty font-sans text-sm leading-relaxed text-ivory/70">
                {t.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
