import { motion, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CTAButton from '../components/CTAButton'
import { Leaf, Check } from '../components/icons'
import { images } from '../config/images'
import { aboutData } from '../data/about'
import { siteConfig } from '../config/site'

export default function About() {
  const reduceMotion = useReducedMotion()

  return (
    <>
      <PageHero
        breadcrumb="About"
        eyebrow="About Shanthi"
        title="A living testament to the power of healing."
        description="Her story is not a lecture — it is a mirror. Shanthi's journey from the structured world of IT to the deep, compassionate work of therapy and coaching was forged in her own healing, and offered now for yours."
        image={images.about.portraitHero}
        alt="A professional portrait of Shanthi Akula"
      />

      {/* Intro + portrait */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-beige to-champagne/30 blur-xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] ring-1 ring-beige/60">
                <img
                  src={images.about.portraitHero}
                  alt="Shanthi Akula — professional portrait"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <span className="eyebrow">The Person</span>
            <h2 className="heading-lg mt-5 text-4xl text-balance sm:text-5xl">
              {aboutData.intro}
            </h2>
            <div className="divider-leaf mt-7" />
            <p className="mt-7 text-pretty font-sans text-base leading-relaxed text-espresso/75 sm:text-lg">
              Shanthi works as a therapist, hypnotherapist, past life regression therapist, life
              mastery coach and narcissistic abuse recovery expert — globally practising, and grounded
              in the belief that the life you desire can be created from your most authentic and
              honest parts.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {aboutData.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-gold/40 px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wide-2 text-forest"
                >
                  {role}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy quote band */}
      <section className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
        <div className="absolute inset-0 opacity-20">
          <img src={images.about.philosophy} alt="" aria-hidden="true" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="absolute inset-0 bg-forest/85" />
        <div className="container-prose relative text-center">
          <Reveal light>
            <Leaf className="mx-auto h-10 w-10 text-champagne" />
            <p className="mt-8 font-display text-3xl italic leading-relaxed text-ivory sm:text-4xl text-balance">
              {aboutData.philosophy}
            </p>
            <p className="mt-8 font-sans text-xs uppercase tracking-wide-3 text-champagne">
              Shanthi Akula — Her Philosophy
            </p>
          </Reveal>
        </div>
      </section>

      {/* The journey */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Her Journey"
            title="From surviving to thriving — a personal story of narcissistic abuse recovery."
          />

          <div className="mx-auto mt-16 max-w-4xl space-y-6 font-sans text-base leading-relaxed text-espresso/75">
            {aboutData.recoveryStory.map((para, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-pretty">{para}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-12 max-w-2xl text-center">
            <div className="card-surface p-8 text-center">
              <p className="text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                Shanthi's website stands as a testament to this journey — a safe space where closely
                connected spirits can find solace and empowerment. Through sharing her story, she
                aims to connect with those who yearn for transformation, offering them a roadmap to
                healing and a vibrant, purposeful life beyond the chains of abuse.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-sand py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="The Path" title="A timeline of transformation." />

          <div className="relative mx-auto mt-16 max-w-3xl">
            {/* Vertical line */}
            <div className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold/60 via-beige to-gold/60 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-12">
              {aboutData.timeline.map((item, i) => (
                <Reveal
                  key={item.period}
                  delay={i * 0.08}
                  className={`relative pl-12 md:w-1/2 md:pl-0 ${
                    i % 2 === 0
                      ? 'md:ml-auto md:pl-12'
                      : 'md:pr-12 md:text-right'
                  }`}
                >
                  <span
                    className={`absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-gold bg-ivory font-display text-xs text-gold md:left-auto ${
                      i % 2 === 0 ? 'md:-right-4 md:left-auto' : 'md:-left-4'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <Reveal className="card-surface inline-block w-full md:w-auto" delay={0.05}>
                    <p className="font-sans text-[0.65rem] uppercase tracking-wide-3 text-gold">
                      {item.period}
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-forest">{item.title}</h3>
                    <p className="mt-2 text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                      {item.description}
                    </p>
                  </Reveal>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming programs */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="What's Ahead"
            title="Programs growing in this space."
            description="These programs are being developed with care — a growing offering for those ready to take their next step in a supported, community-minded way."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {aboutData.upcomingPrograms.map((p, i) => (
              <Reveal
                key={p.title}
                delay={(i % 2) * 0.1}
                className="card-surface flex gap-5 p-7"
              >
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-forest/10 font-display text-xl text-forest">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl text-forest">{p.title}</h3>
                  <p className="mt-2 text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                    {p.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <motion.img
          src={images.home.discoveryCall}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          initial={reduceMotion ? false : { scale: 1.12 }}
          animate={reduceMotion ? undefined : { scale: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-forest/80" />
        <div className="container-luxe relative z-10 py-24 text-center sm:py-32">
          <Reveal light>
            <h2 className="heading-lg text-4xl text-balance text-ivory sm:text-5xl">
              Let's walk the rest of the journey together.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty font-sans text-base leading-relaxed text-ivory/85">
              {siteConfig.brand.tagline} — begin with a free 30-minute clarity call.
            </p>
            <div className="mt-10">
              <CTAButton href={siteConfig.booking.discoveryCallUrl} external variant="light" label="Book a Discovery Call" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
