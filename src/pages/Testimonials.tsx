import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight, Leaf, Quote } from '../components/icons'
import { testimonials } from '../data/testimonials'
import { images } from '../config/images'

const storyMeta = [
  {
    theme: 'Trauma Healing & Freedom',
    image: '/images/nature/forest-light.jpg',
    alt: 'Morning sunlight streaming peacefully through a tall green forest',
    caption: 'Light returning through the trees',
    arched: true,
  },
  {
    theme: 'Boundaries & Emotional Resilience',
    image: '/images/nature/waterfall-forest.jpg',
    alt: 'A steady waterfall flowing gracefully through a lush forest',
    caption: 'Steady strength, quiet clarity',
    arched: false,
  },
  {
    theme: 'Grief & Compassionate Healing',
    image: '/images/nature/sunset-glow.jpg',
    alt: 'Soft golden light glowing peacefully across a calm horizon at dusk',
    caption: 'Gentle warmth after a storm',
    arched: true,
  },
]

export default function Testimonials() {
  return (
    <>
      <PageHero
        breadcrumb="Testimonials"
        eyebrow="Client Experiences"
        title="Voices of transformation."
        description="These reflections are shared by clients who walked these paths. Preserved exactly as written — authentic, unfiltered and deeply personal."
        image={images.home.transformation}
        alt="A misty green valley at dawn"
      />

      {/* Quiet nature-inspired editorial intro strip */}
      <section className="border-b border-beige/60 bg-ivory py-12 sm:py-16">
        <div className="container-luxe">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-2.5 font-sans text-[11px] uppercase tracking-[0.22em] text-[#9f503b]">
              <Leaf className="h-3.5 w-3.5 text-[#dda96d]" />
              Real Journeys · Real Words
            </span>
            <p className="mt-4 font-display text-2xl font-light leading-snug text-forest sm:text-3xl">
              Every healing journey unfolds in its own quiet season — guided with safety, warmth and deep respect.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Alternating magazine-style testimonial showcase paired with serene nature imagery */}
      <section className="bg-ivory py-20 sm:py-28 lg:py-32">
        <div className="container-luxe space-y-20 sm:space-y-28 lg:space-y-32">
          {testimonials.map((t, i) => {
            const meta = storyMeta[i] ?? storyMeta[0]
            const reverse = i % 2 === 1

            return (
              <Reveal key={t.name} delay={0.08}>
                <article className="grid items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16">
                  {/* Nature photography column */}
                  <div
                    className={`lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="group relative mx-auto max-w-md lg:max-w-none">
                      {/* Soft warm halo */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -inset-3 bg-gradient-to-br from-sand via-beige/40 to-champagne/25 opacity-70 blur-xl ${
                          meta.arched
                            ? 'rounded-[180px_180px_2.5rem_2.5rem]'
                            : 'rounded-[2.5rem]'
                        }`}
                      />
                      <div
                        className={`relative overflow-hidden border border-[#B56852]/20 bg-espresso shadow-[0_24px_55px_-22px_rgba(13,43,37,0.35)] ${
                          meta.arched
                            ? 'rounded-[160px_160px_2rem_2rem] sm:rounded-[190px_190px_2.25rem_2.25rem]'
                            : 'rounded-[2rem] sm:rounded-[2.25rem]'
                        }`}
                      >
                        <img
                          src={meta.image}
                          alt={meta.alt}
                          className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] ease-smooth group-hover:scale-105"
                          loading="lazy"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0d2b25]/55 via-transparent to-transparent"
                        />
                        <p className="absolute bottom-5 left-6 right-6 font-display text-lg italic tracking-[0.01em] text-[#f4efe6]/95">
                          {meta.caption}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Testimonial reflection column */}
                  <div
                    className={`lg:col-span-7 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="rounded-[2rem] border border-beige/70 bg-white/70 p-7 shadow-[0_20px_50px_-28px_rgba(13,43,37,0.2)] backdrop-blur-sm sm:p-10 lg:p-12">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#9f503b]">
                          Reflection 0{i + 1}
                        </span>
                        <span aria-hidden="true" className="h-px w-8 bg-[#B56852]/40" />
                        <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-forest/65">
                          {meta.theme}
                        </span>
                      </div>

                      <Quote className="mt-7 h-9 w-9 text-[#dda96d]/75 sm:h-10 sm:w-10" />

                      <blockquote className="mt-5 font-display text-[1.45rem] font-normal leading-[1.52] text-forest text-pretty sm:text-[1.7rem] lg:text-[1.85rem]">
                        “{t.text}”
                      </blockquote>

                      <div className="mt-9 flex items-center gap-4 border-t border-beige/70 pt-6">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#dda96d]/50 bg-[#0d2b25] font-display text-xl text-[#f4efe6] shadow-sm sm:h-14 sm:w-14 sm:text-2xl">
                          {t.name.charAt(0)}
                        </span>
                        <div>
                          <p className="font-display text-xl font-semibold leading-tight text-forest-deep">
                            {t.name}
                          </p>
                          <p className="mt-0.5 font-sans text-[11px] uppercase tracking-[0.22em] text-[#9f503b]">
                            {t.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}

          {/* Respect & privacy note */}
          <Reveal className="mx-auto max-w-3xl">
            <div className="rounded-3xl border border-beige/60 bg-sand/55 px-7 py-6 text-center sm:px-10">
              <p className="text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                Testimonials are shared with gratitude and are subject to ongoing permission and
                privacy review. Every experience is personal, and no two journeys — or outcomes —
                are identical.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Full-bleed nature closing invitation band */}
      <section className="relative overflow-hidden bg-[#0d2b25] py-24 sm:py-32">
        <img
          src="/images/nature/lake-sunrise.jpg"
          alt="A peaceful mountain lake reflecting golden sunrise light"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,43,37,0.78)_0%,rgba(13,43,37,0.62)_50%,rgba(13,43,37,0.88)_100%)]"
        />
        <div className="container-luxe relative z-10 text-center">
          <Reveal light className="mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.24em] text-[#dda96d]">
              <Leaf className="h-3.5 w-3.5" />
              Begin Your Journey
            </span>
            <h2 className="mt-5 font-display text-4xl font-light leading-tight text-[#f4efe6] text-balance sm:text-5xl">
              Your story could be the next chapter of healing.
            </h2>
            <p className="mt-5 text-pretty font-sans text-base leading-relaxed text-[#f4efe6]/80">
              Start with a calm, complimentary 30-minute clarity call to explore what you are navigating and how we can walk forward together.
            </p>
            <div className="mt-10">
              <Link
                to="/book-call"
                className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-champagne px-8 py-4 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#0d2b25] transition-all duration-500 hover:bg-[#f4efe6] hover:shadow-[0_18px_40px_-14px_rgba(6,22,18,0.5)] sm:text-sm"
              >
                Book a 30 Min Clarity Call
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
