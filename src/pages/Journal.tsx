import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight, Leaf } from '../components/icons'
import { articles, articleCategories } from '../data/journal'
import { images } from '../config/images'
import { siteConfig } from '../config/site'

export default function Journal() {
  return (
    <>
      <PageHero
        breadcrumb="Journal"
        eyebrow="Journal & Insights"
        title="Reflections for the journey inward."
        description="Field notes, therapeutic reflections and gentle guidance — written with care, to accompany your own path of self-discovery."
        image={images.home.journal}
        alt="A river winding through a peaceful green valley"
      />

      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-luxe">
          {/* Category filters — data-driven, rendered even with no articles */}
          <Reveal>
            <div className="flex flex-wrap justify-center gap-3">
              {articleCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="rounded-full border border-beige px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-wide-2 text-espresso/70 transition-all duration-300 hover:border-gold hover:text-forest"
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {articles.length === 0 ? (
            <Reveal className="mt-20">
              <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl">
                <div className="relative aspect-[16/9] overflow-hidden bg-espresso">
                  <img
                    src={images.journal.fallback}
                    alt="A peaceful forest with soft morning light"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 to-espresso/30" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <Leaf className="h-10 w-10 text-champagne" />
                    <h2 className="mt-6 font-display text-3xl text-ivory sm:text-4xl">
                      The Journal Opens Soon
                    </h2>
                    <p className="mx-auto mt-4 max-w-md text-pretty font-sans text-sm text-ivory/80">
                      This space is being prepared with care. Articles, therapeutic reflections and
                      guided insights will appear here as they are published — a steady companion for
                      your own journey inward.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-3">
                {['Self-Discovery', 'Healing', 'Relationships'].map((theme, i) => (
                  <Reveal key={theme} delay={i * 0.1} className="rounded-2xl border border-beige/60 p-6">
                    <p className="font-display text-2xl text-forest">{theme}</p>
                    <p className="mt-3 text-pretty font-sans text-sm leading-relaxed text-espresso/70">
                      {i === 0
                        ? 'Practical reflections on understanding yourself, your patterns and your needs.'
                        : i === 1
                        ? 'Gentle guidance through the process of healing, one step at a time.'
                        : 'Thoughts on building healthier, more conscious connections.'}
                    </p>
                  </Reveal>
                ))}
              </div>

              <div className="mx-auto mt-16 max-w-2xl text-center">
                <p className="font-sans text-sm text-espresso/65">
                  Want to walk this journey with Shanthi directly?
                </p>
                <a
                  href={siteConfig.booking.discoveryCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-4 font-sans text-sm font-semibold uppercase tracking-wide-2 text-ivory transition-all duration-500 hover:bg-forest-deep"
                >
                  Book a Discovery Call
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ) : (
            <div className="mt-20 grid gap-10 md:grid-cols-2">
              {articles.map((a) => (
                <Reveal key={a.slug}>
                  <Link to={`/journal/${a.slug}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                      <img
                        src={a.cover}
                        alt={a.title}
                        className="h-full w-full object-cover transition-transform duration-[1.4s] ease-smooth group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    <span className="mt-5 font-sans text-[0.65rem] uppercase tracking-wide-3 text-gold">
                      {a.category}
                    </span>
                    <h2 className="mt-2 font-display text-2xl text-forest transition-colors group-hover:text-gold">
                      {a.title}
                    </h2>
                    <p className="mt-2 text-pretty font-sans text-sm text-espresso/70">{a.excerpt}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
