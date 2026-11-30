import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CTAButton from '../components/CTAButton'
import { Quote } from '../components/icons'
import { testimonials } from '../data/testimonials'
import { images } from '../config/images'
import { siteConfig } from '../config/site'

const portraits = [images.home.aboutSplit, images.home.journal, images.about.timeline]

export default function Testimonials() {
  return (
    <>
      <PageHero
        breadcrumb="Testimonials"
        eyebrow="Client Experiences"
        title="Voices of transformation."
        description="These reflections are shared by clients who walked these paths. They are preserved exactly as written — authentic, unfiltered and deeply personal."
        image={images.home.transformation}
        alt="A misty green valley at dawn"
      />

      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-luxe">
          <div className="flex flex-col gap-10">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <article className="grid gap-8 lg:grid-cols-[0.25fr_1fr] lg:gap-14">
                  <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-2xl">
                    <img
                      src={portraits[i]}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <Quote className="h-10 w-10 text-gold/50" />
                    <p className="mt-5 font-display text-2xl leading-relaxed text-forest text-pretty sm:text-3xl">
                      “{t.text}”
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest font-display text-xl text-ivory">
                        {t.name.charAt(0)}
                      </span>
                      <div>
                        <p className="font-sans text-sm font-semibold text-forest">{t.name}</p>
                        <p className="font-sans text-xs uppercase tracking-wide-3 text-gold">
                          {t.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-20 max-w-3xl">
            <div className="rounded-3xl bg-sand/70 p-8 text-center">
              <p className="text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                Testimonials are shared with gratitude and are subject to ongoing permission and
                privacy review. Every experience is personal, and no two journeys — or outcomes —
                are identical.
              </p>
            </div>
          </Reveal>

          <Reveal className="mx-auto mt-12 max-w-2xl text-center">
            <p className="font-display text-3xl text-balance text-forest">
              Your story could be the next chapter of healing.
            </p>
            <div className="mt-8">
              <CTAButton href={siteConfig.booking.discoveryCallUrl} external variant="primary" label="Book a Discovery Call" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
