import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { ArrowRight, Check, Quote, Leaf } from '../components/icons'
import { services, getService } from '../data/services'
import { servicePages, type ContentBlock } from '../data/serviceContent'
import { siteConfig } from '../config/site'
import NotFound from './NotFound'

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'heading':
      return (
        <Reveal>
          <h3 className="heading-lg mt-14 text-3xl text-balance sm:text-4xl">{block.text}</h3>
        </Reveal>
      )
    case 'paragraph':
      return (
        <Reveal>
          <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-espresso/75 sm:text-lg">
            {block.text}
          </p>
        </Reveal>
      )
    case 'quote':
      return (
        <Reveal>
          <blockquote className="mt-10 border-l-2 border-gold pl-6">
            <p className="font-display text-2xl italic leading-relaxed text-forest text-pretty sm:text-3xl">
              {block.text}
            </p>
          </blockquote>
        </Reveal>
      )
    case 'list':
      return (
        <Reveal>
          <ul className="mt-6 space-y-4">
            {block.items?.map((item, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="mt-1.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p className="text-pretty font-sans text-base leading-relaxed text-espresso/75">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      )
    case 'notice':
      return (
        <Reveal>
          <div className="mt-10 rounded-2xl border border-gold/40 bg-sand/60 p-6">
            <div className="flex items-start gap-4">
              <Leaf className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" />
              <p className="text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                {block.text}
              </p>
            </div>
          </div>
        </Reveal>
      )
    default:
      return null
  }
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = slug ? getService(slug) : undefined
  const page = slug ? servicePages[slug] : undefined

  if (!service || !page) {
    return <NotFound />
  }

  const otherServices = services.filter((s) => s.slug !== service.slug)

  return (
    <>
      <PageHero
        breadcrumb="Services"
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.intro}
        image={page.hero.image}
        alt={page.hero.alt}
      />

      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-luxe">
          <div className="mx-auto max-w-3xl">
            {/* Intro highlight cards */}
            {service.highlights.length > 0 && (
              <Reveal>
                <div className="grid gap-5 sm:grid-cols-2">
                  {service.highlights.map((h) => (
                    <div
                      key={h.title}
                      className="rounded-2xl border border-beige/60 bg-ivory p-7"
                    >
                      <h3 className="font-display text-xl text-forest">{h.title}</h3>
                      <p className="mt-3 text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                        {h.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Long-form content */}
            <div className="mt-12">
              {page.body.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          </div>

          {/* Booking CTA */}
          <Reveal className="mx-auto mt-20 max-w-4xl">
            <div className="relative overflow-hidden rounded-3xl bg-forest px-8 py-14 text-center sm:px-16">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-champagne/15 blur-3xl" />
              <Quote className="mx-auto h-8 w-8 text-champagne" />
              <h2 className="heading-lg mt-5 text-3xl text-balance text-ivory sm:text-4xl">
                Ready to begin your journey?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty font-sans text-base leading-relaxed text-ivory/80">
                Book a free 30-minute clarity call to explore how this service could support you —
                with no obligation and no pressure.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href={siteConfig.booking.discoveryCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-champagne px-9 py-5 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest transition-all duration-500 hover:bg-ivory"
                >
                  Book a Discovery Call
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </a>
                <Link to="/contact" className="btn-outline !border-champagne/60 !text-ivory hover:!bg-ivory/10">
                  Ask a Question
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="bg-sand py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="Continue Exploring" title="Other paths on the journey." />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {otherServices.map((s) => (
              <Reveal key={s.slug} className="h-full">
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-3xl bg-ivory p-8 ring-1 ring-beige/60 transition-all duration-500 hover:-translate-y-1.5"
                >
                  <span className="eyebrow">{s.eyebrow}</span>
                  <h3 className="mt-4 font-display text-2xl text-forest">{s.title}</h3>
                  <p className="mt-3 text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                    {s.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-all duration-500 group-hover:translate-x-1 group-hover:text-gold" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="h-1" />
    </>
  )
}
