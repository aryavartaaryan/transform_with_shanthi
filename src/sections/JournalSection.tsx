import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/icons'
import { articles } from '../data/journal'
import { images } from '../config/images'

export default function JournalSection() {
  const featured = articles[0]
  const rest = articles.slice(1, 4)

  return (
    <section id="journal" className="bg-ivory py-24 sm:py-32">
      <div className="container-luxe">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="eyebrow">Journal &amp; Insights</span>
            <h2 className="heading-lg mt-5 text-4xl text-balance sm:text-5xl">
              Reflections for the journey inward.
            </h2>
          </div>
          <Link to="/journal" className="group inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest">
            View All Articles
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {articles.length === 0 ? (
          <Reveal className="mt-16">
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src={images.home.journal}
                alt="A peaceful river winding through a green valley"
                className="h-72 w-full object-cover sm:h-96"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 to-espresso/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="font-display text-3xl text-ivory">The Journal Opens Soon</p>
                <p className="mt-3 max-w-md text-pretty font-sans text-sm text-ivory/80">
                  Article field notes, therapeutic reflections and guided wisdom will be shared here
                  soon. This space is growing with care — watch for the first entries.
                </p>
                <Link
                  to="/journal"
                  className="btn-light mt-8"
                >
                  Visit the Journal
                </Link>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {featured && (
              <Link
                to={`/journal/${featured.slug}`}
                className="group relative overflow-hidden rounded-3xl"
              >
                <div className="relative h-[26rem] overflow-hidden">
                  <img
                    src={featured.cover}
                    alt={featured.title}
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-smooth group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
                  <span className="absolute top-6 left-7 font-sans text-[0.65rem] uppercase tracking-wide-3 text-champagne">
                    {featured.category}
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="font-display text-3xl text-ivory">{featured.title}</h3>
                  </div>
                </div>
              </Link>
            )}
            <div className="flex flex-col gap-8">
              {rest.map((a) => (
                <Link
                  key={a.slug}
                  to={`/journal/${a.slug}`}
                  className="group flex flex-1 gap-6"
                >
                  <div className="relative aspect-[4/3] w-32 flex-shrink-0 overflow-hidden rounded-xl sm:w-40">
                    <img
                      src={a.cover}
                      alt={a.title}
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-smooth group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <span className="font-sans text-[0.65rem] uppercase tracking-wide-3 text-gold">
                      {a.category}
                    </span>
                    <h3 className="mt-2 font-display text-xl text-forest transition-colors duration-300 group-hover:text-gold">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-pretty font-sans text-sm leading-relaxed text-espresso/65">
                      {a.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
