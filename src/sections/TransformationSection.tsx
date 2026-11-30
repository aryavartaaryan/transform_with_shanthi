import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/icons'
import { images } from '../config/images'

// Homepage transforms — editorial, non-repetitive service presentation
const homeServices = [
  {
    title: 'Life Mastery Coaching',
    description:
      'Purpose discovery, goal achievement, vision board workshops and holistic growth across every area of your life.',
    image: images.services.lifeMastery,
    to: '/services/life-mastery-coaching',
  },
  {
    title: 'Hypnotherapy',
    description:
      'Guided states of deep relaxation that support change from within — part of Shanthi\'s integrated therapeutic toolkit.',
    image: images.services.hypnotherapy,
    to: '/services/hypnotherapy',
  },
  {
    title: 'Past Life Regression Therapy',
    description:
      'A contemplative journey across time — exploring the depths of self-understanding with thoughtful, non-judgmental support.',
    image: images.services.pastLife,
    to: '/services/past-life-regression',
  },
  {
    title: 'Breakthrough from Narcissistic Abuse',
    description:
      'A sensitive, step-by-step framework to recognise, recover from and move beyond narcissistic relationships.',
    image: images.services.narcissisticAbuse,
    to: '/services/narcissistic-abuse-recovery',
  },
]

export default function TransformationSection() {
  return (
    <section id="transformation" className="relative bg-sand py-24 sm:py-32">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">A Journey of Transformation</span>
          <h2 className="heading-lg mt-5 text-4xl text-balance sm:text-5xl">
            Four paths, one destination — a life lived with purpose, peace and authenticity.
          </h2>
          <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-espresso/75 sm:text-lg">
            Whether you are seeking clarity, healing, freedom from past patterns or the tools to
            master your next chapter, there is a journey here that begins with you.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {homeServices.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 2) * 0.15}
              className="group relative overflow-hidden rounded-3xl shadow-[0_24px_60px_-30px_rgba(38,59,50,0.4)] ring-1 ring-beige/50"
            >
              <Link to={s.to} className="block">
                <div className="relative h-72 overflow-hidden bg-espresso sm:h-80">
                  <img
                    src={s.image}
                    alt={`${s.title} — natural landscape representing this journey`}
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-smooth group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
                  <span className="absolute top-6 left-7 font-sans text-[0.65rem] uppercase tracking-wide-3 text-champagne">
                    0{i + 1} — Explore
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="font-display text-2xl font-medium text-ivory sm:text-3xl">
                      {s.title}
                    </h3>
                  </div>
                </div>
                <div className="bg-ivory p-8">
                  <p className="text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                    {s.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-all duration-500 group-hover:translate-x-1 group-hover:text-gold" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex justify-center">
          <Link to="/services" className="link-underline">
            View All Services &amp; Programmes
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
