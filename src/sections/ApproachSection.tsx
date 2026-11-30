import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { approaches } from '../data/approaches'

export default function ApproachSection() {
  return (
    <section id="approach" className="bg-ivory py-24 sm:py-32">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Her Approach</span>
          <h2 className="heading-lg mt-5 text-4xl text-balance sm:text-5xl">
            Evidence-informed care, offered with deep humanity.
          </h2>
          <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-espresso/75 sm:text-lg">
            Shanthi draws on a range of recognised therapeutic and coaching approaches, combining
            them thoughtfully to meet each person where they are. No single method is right for
            everyone — the approach is always shaped around you.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {approaches.map((a, i) => (
            <Reveal
              key={a.name}
              delay={(i % 2) * 0.12}
              className="group card-surface flex flex-col p-9 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(38,59,50,0.45)]"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl text-champagne/60">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl text-forest">{a.name}</h3>
                </div>
              </div>
              <p className="mt-5 text-pretty font-sans text-sm leading-relaxed text-espresso/75">
                {a.description}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Link to="/approach" className="link-underline">
            Explore Her Approach in Depth
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
