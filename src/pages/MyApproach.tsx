import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CTAButton from '../components/CTAButton'
import { images } from '../config/images'

const journeySteps = [
  {
    step: 'Step 01',
    name: '01. Free 20-Minute Clarity Call',
    description:
      'We begin with a complimentary introductory conversation where you can briefly share what brings you here, ask questions and understand how I may be able to help.',
  },
  {
    step: 'Step 02',
    name: '02. Understanding Your Needs',
    description:
      'During our conversation, I get an initial understanding of your concerns, challenges and goals.',
  },
  {
    step: 'Step 03',
    name: '03. Personalised Therapy Approach',
    description:
      'Based on your needs, I explain the therapeutic approaches that may be suitable, such as hypnotherapy, regression therapy, inner child healing or subconscious rewiring.',
  },
  {
    step: 'Step 04',
    name: '04. Begin Your Transformation Journey',
    description:
      'If we mutually feel the approach is appropriate, we can discuss the session structure, duration and fees before scheduling your first session.',
  },
]

const principles = [
  {
    title: 'Safety first',
    text: 'Every session moves at a pace that feels right for you. You are never pushed past what you are ready for, and you always hold the steering wheel.',
  },
  {
    title: 'Whole-person care',
    text: 'Mind, emotions, relationships and circumstances are considered together — healing happens in context, not in isolation.',
  },
  {
    title: 'Evidence with humanity',
    text: 'Recognised therapeutic approaches are combined with genuine warmth. Technique without care is not care — care without sound method is not enough.',
  },
  {
    title: 'Tailored, never templated',
    text: 'No single approach is right for everyone. Methods are chosen thoughtfully for you, and revisited as your needs change.',
  },
]

export default function MyApproach() {
  return (
    <>
      <PageHero
        breadcrumb="My Approach"
        eyebrow="My Approach"
        title="A blend of evidence and empathy, shaped around you."
        description="Shanthi draws on recognised therapeutic and coaching approaches and weaves them together with care — so that the method serves the person, never the other way around."
        image={images.home.approach}
        alt="Sunlight filtering through a green forest canopy"
      />

      {/* Approaches */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="How We Begin"
            title="Every transformation begins with understanding."
            description="Before beginning a therapy journey, it's important to understand what you're experiencing, what you wish to change and whether my approach is right for you."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {journeySteps.map((a, i) => (
              <Reveal
                key={a.name}
                delay={(i % 2) * 0.1}
                className="group relative overflow-hidden rounded-3xl ring-1 ring-beige/60"
              >
                <div className="relative h-64 overflow-hidden bg-espresso">
                  <img
                    src={[images.services.hypnotherapyAlt, images.home.transformation, images.services.pastLifeAlt, images.home.selfDiscovery][i]}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-smooth group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 to-espresso/20" />
                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <span className="font-sans text-[0.65rem] uppercase tracking-wide-3 text-champagne">
                      {a.step}
                    </span>
                    <h3 className="mt-2 font-display text-2xl text-ivory">{a.name}</h3>
                  </div>
                </div>
                <div className="bg-ivory p-8">
                  <p className="text-pretty font-sans text-base leading-relaxed text-espresso/75">
                    {a.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-forest py-24 text-ivory sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Principles"
            title="How the work is held."
            light
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal
                key={p.title}
                delay={(i % 2) * 0.1}
                light
                className="rounded-3xl border border-champagne/20 p-8"
              >
                <h3 className="font-display text-2xl text-champagne">{p.title}</h3>
                <p className="mt-4 text-pretty font-sans text-base leading-relaxed text-ivory/75">
                  {p.text}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal light className="mx-auto mt-16 max-w-2xl text-center">
            <p className="text-pretty font-display text-2xl text-balance text-ivory">
              The right approach is the one that meets you — honestly, respectfully, and at your pace.
            </p>
            <div className="mt-10">
              <CTAButton to="/book-call" variant="light" label="Book a 30 Min Clarity Call" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
