import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/icons'
import { siteConfig } from '../config/site'
import { images } from '../config/images'
import { services } from '../data/services'

const serviceImageMap: Record<string, string> = {
  'hypnotherapy': images.services.hypnotherapy,
  'past-life-regression': images.services.pastLife,
  'narcissistic-abuse-recovery': images.services.narcissisticAbuse,
  'life-mastery-coaching': images.services.lifeMastery,
  'inner-child-healing': images.services.innerChild,
  'life-relationship-patterns': images.services.lifePatterns,
  'certification-programmes': images.services.certification,
}

export default function ServicesIndex() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        eyebrow="Services & Programmes"
        title="A path for every season of your life."
        description="From deep subconscious healing and recovery to life mastery and practitioner certification, each programme is a carefully considered journey — offered with warmth, integrity and a genuine commitment to your growth."
        image={images.home.transformation}
        alt="A misty green valley at dawn"
      />

      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-luxe">
          <div className="flex flex-col gap-16">
            {services.map((service, i) => {
              const image = serviceImageMap[service.slug] ?? images.home.transformation
              const reversed = i % 2 === 1
              return (
                <Reveal
                  key={service.slug}
                  className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
                >
                  <div className={reversed ? 'lg:order-2' : ''}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="group relative block overflow-hidden rounded-3xl"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-espresso">
                        <img
                          src={image}
                          alt={`${service.title} — natural landscape representing this programme`}
                          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-smooth group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
                      </div>
                    </Link>
                  </div>

                  <div className={reversed ? 'lg:order-1' : ''}>
                    <span className="eyebrow">
                      {String(i + 1).padStart(2, '0')} · {service.eyebrow}
                    </span>
                    <h2 className="heading-lg mt-5 text-3xl text-balance sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-5 text-pretty font-sans text-base leading-relaxed text-espresso/75 sm:text-lg">
                      {service.summary}
                    </p>
                    <div className="mt-8">
                      <Link
                        to={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 font-sans text-sm font-semibold uppercase tracking-wide-2 text-ivory transition-all duration-500 hover:bg-forest-deep hover:shadow-xl"
                      >
                        Explore this programme
                        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal className="mx-auto mt-20 max-w-2xl text-center">
            <div className="card-surface p-8">
              <p className="text-pretty font-display text-2xl text-forest">
                Not sure which path is right for you?
              </p>
              <p className="mt-4 font-sans text-sm leading-relaxed text-espresso/75">
                A free 30-minute clarity call is the perfect place to begin. Shanthi will listen,
                help you understand your needs, and suggest the approach that may serve you best —
                with no obligation to continue.
              </p>
              <div className="mt-7">
                <a
                  href={siteConfig.booking.discoveryCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Book a Discovery Call
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
