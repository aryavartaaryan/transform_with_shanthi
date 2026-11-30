import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import CTAButton from '../components/CTAButton'
import { ArrowLeft, ArrowRight } from '../components/icons'
import { articles, getArticle } from '../data/journal'
import NotFound from './NotFound'
import { siteConfig } from '../config/site'

export default function JournalArticle() {
  const { slug } = useParams()
  const article = slug ? getArticle(slug) : undefined

  if (!article) {
    return <NotFound />
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <article className="bg-ivory">
      {/* Article header */}
      <header className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="absolute inset-0">
          <img
            src={article.cover}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-30"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 via-ivory to-ivory" />
        </div>
        <div className="container-prose relative">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 font-sans text-xs uppercase tracking-wide-3 text-espresso/55">
                <li>
                  <Link to="/journal" className="transition-colors hover:text-gold">
                    Journal
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-gold">{article.category}</li>
              </ol>
            </nav>
            <span className="eyebrow">{article.category}</span>
            <h1 className="heading-xl mt-5 text-4xl text-balance sm:text-5xl">{article.title}</h1>
            <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-espresso/70 sm:text-lg">
              {article.excerpt}
            </p>
            <div className="mt-8 flex items-center gap-5 font-sans text-xs uppercase tracking-wide-3 text-espresso/55">
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime}</span>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Article body */}
      <div className="container-prose py-16">
        <div className="space-y-8">
          {article.body.map((para, i) => (
            <Reveal key={i}>
              <p className="text-pretty font-sans text-base leading-[1.9] text-espresso/85 sm:text-lg">
                {para}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <div className="rounded-3xl bg-sand/60 p-8 text-center">
            <p className="font-display text-2xl text-forest">
              This reflection offered you something today.
            </p>
            <p className="mt-4 text-pretty font-sans text-sm leading-relaxed text-espresso/75">
              If you would like to explore this further with Shanthi, a free 30-minute clarity call
              is a gentle place to begin.
            </p>
            <div className="mt-7">
              <CTAButton href={siteConfig.booking.discoveryCallUrl} external variant="primary" label="Book a Discovery Call" />
            </div>
          </div>
        </Reveal>

        {/* Back link */}
        <div className="mt-12">
          <Link
            to="/journal"
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" />
            Back to the Journal
          </Link>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-beige/60 bg-sand/40 py-20">
          <div className="container-luxe">
            <Reveal>
              <h2 className="heading-lg text-3xl text-forest sm:text-4xl">Related reading</h2>
            </Reveal>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((a) => (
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
                    <h3 className="mt-2 font-display text-xl text-forest transition-colors group-hover:text-gold">
                      {a.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wide-2 text-forest">
                      Read
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
