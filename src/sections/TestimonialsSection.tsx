import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { Quote } from '../components/icons'
import { testimonials } from '../data/testimonials'
import { images } from '../config/images'

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-sand py-24 sm:py-32">
      {/* Decorative texture */}
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-champagne/15 blur-3xl" />

      <div className="container-luxe">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Client Experiences</span>
          <h2 className="heading-lg mt-5 text-4xl text-balance sm:text-5xl">
            Words from those who walked the path.
          </h2>
          <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-espresso/75">
            Authentic reflections shared by clients — preserved exactly as written. Every journey is
            personal, and every voice here speaks to the power of taking the first step.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-8">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.1}
              className={`grid items-center gap-8 lg:grid-cols-[0.22fr_1fr] lg:gap-14 ${
                i % 2 === 1 ? 'lg:[direction:rtl]' : ''
              }`}
            >
              <div className="lg:[direction:ltr]">
                <div
                  className={`flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-2xl ${
                    i === 0 ? 'bg-forest' : 'bg-beige/60'
                  }`}
                >
                  <img
                    src={[images.home.aboutSplit, images.home.journal, images.about.timeline][i]}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="lg:[direction:ltr]">
                <Quote className="h-10 w-10 text-gold/50" />
                <p className="mt-4 font-display text-2xl leading-relaxed text-forest text-pretty sm:text-[1.7rem]">
                  “{t.text}”
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest font-display text-lg text-ivory">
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
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <Link to="/testimonials" className="link-underline">
            Read More Client Experiences
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
