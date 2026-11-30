import Reveal from '../components/Reveal'
import CTAButton from '../components/CTAButton'
import { images } from '../config/images'
import { aboutData } from '../data/about'

export default function MeetShanthiSection() {
  return (
    <section id="meet-shanthi" className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
      {/* Soft nature impression behind the section */}
      <div className="absolute inset-0 opacity-25">
        <img
          src={images.home.transformation}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-forest via-forest/92 to-forest" />

      <div className="container-luxe relative">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Portrait */}
          <Reveal className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-champagne/50 to-transparent blur-xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] ring-1 ring-champagne/30">
              <img
                src={images.about.portraitJourney}
                alt="Shanthi Akula — a natural, professional portrait"
                className="aspect-[3/4] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>

          {/* Story */}
          <Reveal delay={0.15}>
            <span className="eyebrow !text-champagne">Meet Shanthi</span>
            <h2 className="heading-lg mt-5 text-4xl text-balance text-ivory sm:text-5xl">
              From Quality Assurance in IT to a Quality Assurance Therapist.
            </h2>
            <div className="mt-7 space-y-5 font-sans text-base leading-relaxed text-ivory/80">
              <p className="text-pretty">{aboutData.storyPart1}</p>
              <p className="text-pretty">{aboutData.storyPart2}</p>
            </div>

            <blockquote className="mt-10 border-l-2 border-champagne pl-6">
              <p className="font-display text-xl italic leading-relaxed text-champagne sm:text-2xl">
                {aboutData.philosophy}
              </p>
            </blockquote>

            <div className="mt-10">
              <CTAButton to="/about" variant="light" label="Read Her Full Story" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
