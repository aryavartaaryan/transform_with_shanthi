import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/icons'
import { images } from '../config/images'

interface HomeService {
  title: string
  description: string
  image: string
  to: string
  tracks?: { label: string; title: string }[]
  closing?: string
}

// All seven programmes in Shanthi Akula's exact order
const homeServices: HomeService[] = [
  {
    title: 'Hypnotherapy',
    description:
      'Guiding individuals into a deeper state of trance to access the subconscious mind, identify root causes and work through limiting beliefs, emotional blocks and unresolved trauma.',
    image: images.services.hypnotherapy,
    to: '/services/hypnotherapy',
  },
  {
    title: 'Past Life Regression Therapy',
    description:
      'Going back in time to explore the roots of recurring patterns, unexplained emotions and deep-rooted experiences — gaining insights for future life progression.',
    image: images.services.pastLife,
    to: '/services/past-life-regression',
  },
  {
    title: 'Breakthrough from Narcissistic Abuse',
    description:
      'A 6-Step Proven-to-Work Framework to help you recover, move on, heal and date smart after narcissistic relationships so you can rebuild confidence and attract conscious love.',
    image: images.services.narcissisticAbuse,
    to: '/services/narcissistic-abuse-recovery',
  },
  {
    title: 'Life Mastery Coaching',
    description:
      'Facilitating clients in finding purpose, achieving goals, managing relationships and improving their financial well-being for greater fulfilment in life.',
    image: images.services.lifeMastery,
    to: '/services/life-mastery-coaching',
  },
  {
    title: 'Inner Child Healing',
    description:
      'See yourself differently — through the eyes of your inner child. Reconnect with your younger self, explore unmet needs and nurture the parts of you that need attention.',
    image: images.services.innerChild,
    to: '/services/inner-child-healing',
  },
  {
    title: 'Breakthrough from Life & Relationship Patterns',
    description:
      'Bring hidden subconscious beliefs, emotional triggers and past experiences to the surface to break unhealthy cycles and create a different future for yourself.',
    image: images.services.lifePatterns,
    to: '/services/life-relationship-patterns',
  },
  {
    title: 'Become a Life Coach or an Inner Child Healer',
    description:
      'Explore professional certification programmes by Shanthi Akula and take your first step towards becoming a practitioner who helps others create meaningful transformations.',
    image: images.services.certification,
    to: '/services/certification-programmes',
    tracks: [
      { label: 'A', title: 'Become a Certified Life Coach' },
      { label: 'B', title: 'Become a Certified Inner Child Healer' },
    ],
    closing: 'Learn. Transform. Empower Others.',
  },
]

export default function TransformationSection() {
  return (
    <section id="transformation" className="relative bg-sand py-24 sm:py-32">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">A Journey of Transformation</span>
          <h2 className="heading-lg mt-5 text-4xl text-balance sm:text-5xl">
            Seven paths, one destination — a life lived with purpose, peace and authenticity.
          </h2>
          <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-espresso/75 sm:text-lg">
            Whether you are seeking clarity, healing, freedom from past patterns or the tools to
            master your next chapter, there is a journey here that begins with you.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {homeServices.map((s, i) => {
            const isFeatured = Boolean(s.tracks)
            const indexLabel = `${String(i + 1).padStart(2, '0')} — Explore`

            if (isFeatured) {
              return (
                <Reveal
                  key={s.title}
                  delay={0.1}
                  className="group relative overflow-hidden rounded-3xl shadow-[0_24px_60px_-30px_rgba(38,59,50,0.4)] ring-1 ring-beige/50 md:col-span-2"
                >
                  <Link to={s.to} className="grid bg-ivory md:grid-cols-[1.08fr_0.92fr]">
                    <div className="relative h-72 overflow-hidden bg-espresso sm:h-80 md:h-full md:min-h-[360px]">
                      <img
                        src={s.image}
                        alt={`${s.title} — natural landscape representing this programme`}
                        className="h-full w-full object-cover transition-transform duration-[1.4s] ease-smooth group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
                      <span className="absolute left-7 top-6 font-sans text-[0.65rem] uppercase tracking-wide-3 text-champagne">
                        {indexLabel}
                      </span>
                      <div className="absolute bottom-0 left-0 right-0 p-8">
                        <h3 className="font-display text-2xl font-medium text-ivory sm:text-3xl lg:text-4xl">
                          {s.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between bg-ivory p-8 lg:p-10">
                      <div>
                        <p className="text-pretty font-sans text-sm leading-relaxed text-espresso/75 sm:text-base">
                          {s.description}
                        </p>

                        <ul className="mt-6 space-y-3 border-t border-beige/60 pt-5">
                          {s.tracks?.map((track) => (
                            <li key={track.label} className="flex items-baseline gap-3">
                              <span className="font-sans text-xs font-semibold uppercase tracking-wide-2 text-gold">
                                {track.label}.
                              </span>
                              <span className="font-display text-lg font-medium text-forest sm:text-xl">
                                {track.title}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {s.closing && (
                          <p className="mt-5 font-display text-lg italic text-gold sm:text-xl">
                            {s.closing}
                          </p>
                        )}
                      </div>

                      <span className="mt-7 inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest">
                        Learn More
                        <ArrowRight className="h-4 w-4 transition-all duration-500 group-hover:translate-x-1 group-hover:text-gold" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            }

            return (
              <Reveal
                key={s.title}
                delay={(i % 2) * 0.12}
                className="group relative overflow-hidden rounded-3xl shadow-[0_24px_60px_-30px_rgba(38,59,50,0.4)] ring-1 ring-beige/50"
              >
                <Link to={s.to} className="flex h-full flex-col">
                  <div className="relative h-72 overflow-hidden bg-espresso sm:h-80">
                    <img
                      src={s.image}
                      alt={`${s.title} — natural landscape representing this journey`}
                      className="h-full w-full object-cover transition-transform duration-[1.4s] ease-smooth group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
                    <span className="absolute left-7 top-6 font-sans text-[0.65rem] uppercase tracking-wide-3 text-champagne">
                      {indexLabel}
                    </span>
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <h3 className="font-display text-2xl font-medium text-ivory sm:text-3xl">
                        {s.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between bg-ivory p-8">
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
            )
          })}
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
