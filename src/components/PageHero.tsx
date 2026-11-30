import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'

interface PageHeroProps {
  eyebrow: string
  title: string
  description?: string
  image: string
  alt: string
  breadcrumb?: string
}

/** Shared editorial page header for inner pages. */
export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  alt,
  breadcrumb,
}: PageHeroProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="media-overlay relative flex min-h-[52vh] items-end overflow-hidden pb-20 pt-36">
      <motion.img
        src={image}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        initial={reduceMotion ? false : { scale: 1.15 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        loading="eager"
      />

      <div className="container-luxe relative z-10">
        {breadcrumb && (
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 font-sans text-xs uppercase tracking-wide-3 text-ivory/60">
                <li>
                  <a href="/" className="transition-colors hover:text-champagne">
                    Home
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-champagne">{breadcrumb}</li>
              </ol>
            </nav>
          </Reveal>
        )}
        <Reveal>
          <span className="eyebrow !text-champagne">{eyebrow}</span>
          <h1 className="heading-xl mt-5 text-5xl text-balance text-ivory sm:text-6xl">{title}</h1>
          {description && (
            <p className="mt-6 max-w-2xl text-pretty font-sans text-lg leading-relaxed text-ivory/85">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  )
}
