import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight, Leaf } from '../components/icons'

interface QaItem {
  question: string
  answer: string
}

interface QaCategory {
  id: string
  label: string
  title: string
  subtitle: string
  image: string
  alt: string
  caption: string
  arched: boolean
  items: QaItem[]
}

const categories: QaCategory[] = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    title: 'Beginning Your Journey',
    subtitle: 'Answers to help you take the very first step with clarity and ease.',
    image: '/images/nature/forest-path.jpg',
    alt: 'A sunlit forest pathway winding peacefully through green trees',
    caption: 'Every meaningful journey begins with one calm step',
    arched: true,
    items: [
      {
        question: 'What happens during the free Clarity Call?',
        answer:
          'We begin with a complimentary, relaxed conversation where you can briefly share what brings you here, ask any questions and understand how I may be able to help. There is zero pressure to commit — it is simply a safe space to see whether my approach feels right for you.',
      },
      {
        question: 'How do I know which service or therapy is right for me?',
        answer:
          'You do not need to figure that out alone before reaching out. During our clarity call, I listen carefully to your concerns, patterns and goals, and then explain which therapeutic or coaching approaches — such as hypnotherapy, regression therapy, inner child healing or life mastery coaching — may best support you.',
      },
      {
        question: 'How do I book a session or clarity call?',
        answer:
          'Click any "Book a 30 Min Clarity Call" button on this website, share a few short details about yourself, and pick a date and time slot that works best for you from the scheduling calendar.',
      },
      {
        question: 'Do you offer sessions online and internationally?',
        answer:
          'Yes. Shanthi works with clients across 4+ countries through private, comfortable online sessions — allowing you to experience deep, personal transformation from the quiet privacy of your own home.',
      },
    ],
  },
  {
    id: 'modalities',
    label: 'Hypnotherapy & PLR',
    title: 'Hypnotherapy & Past Life Regression',
    subtitle: 'Understanding subconscious work in calm, plain language.',
    image: '/images/nature/river-mountains.jpg',
    alt: 'A clear winding river flowing peacefully beneath calm mountain peaks',
    caption: 'Exploring the quieter currents beneath the surface',
    arched: false,
    items: [
      {
        question: 'Is hypnotherapy safe — will I lose control or be asleep?',
        answer:
          'Hypnotherapy is gentle, collaborative and completely safe when guided responsibly. You are not unconscious, asleep or out of control — you remain aware, able to hear, speak and pause whenever you choose. It feels similar to deep, focused relaxation.',
      },
      {
        question: 'What can hypnotherapy help with?',
        answer:
          'Hypnotherapy helps access the subconscious mind to explore root causes behind recurring stress, emotional blocks, self-limiting beliefs, confidence struggles and habitual patterns — supporting calmer emotional well-being and lasting behavioural shifts.',
      },
      {
        question: 'What is Past Life Regression Therapy, and do I need to believe in past lives?',
        answer:
          'Past Life Regression Therapy gently guides you to explore deep-rooted experiences, unexplained emotions or recurring themes that feel older than your present story. You do not need any fixed belief beforehand — the process is exploratory, reflective and grounded in personal insight.',
      },
      {
        question: 'How should I prepare for a hypnotherapy or regression session?',
        answer:
          'Choose a quiet, private room where you will not be interrupted, wear comfortable clothing, keep a glass of water nearby and avoid rushing immediately before or after the session. Coming with openness and curiosity is all that is needed.',
      },
    ],
  },
  {
    id: 'healing',
    label: 'Inner Child & Patterns',
    title: 'Inner Child, Patterns & Recovery',
    subtitle: 'Breaking cycles gently and reclaiming your emotional freedom.',
    image: '/images/nature/wildflower-meadow.jpg',
    alt: 'A peaceful wildflower meadow bathed in soft morning light',
    caption: 'Making room for softness, boundaries and renewal',
    arched: true,
    items: [
      {
        question: 'What is Inner Child Healing and who benefits from it?',
        answer:
          'Inner child work helps you reconnect with the younger parts of yourself that may still carry unmet needs, emotional wounds or learned survival rules. It is especially supportive if you struggle with people-pleasing, self-doubt, abandonment fears, perfectionism or emotional overwhelm.',
      },
      {
        question: 'How do you support recovery from narcissistic abuse?',
        answer:
          'Shanthi uses a structured 6-step framework designed to help you untangle emotional confusion, establish firm boundaries, rebuild self-trust, process grief or trauma bonds, move forward cleanly and eventually attract healthier, conscious relationships.',
      },
      {
        question: 'Can this work help break repeating relationship or life patterns?',
        answer:
          'Yes. When the same situations or emotional triggers keep showing up despite your best efforts, subconscious beliefs are often guiding your choices behind the scenes. Bringing those roots into awareness lets you choose differently — naturally and sustainably.',
      },
      {
        question: 'What if I already understand my patterns logically, yet still feel stuck?',
        answer:
          'That is very common. Insight in the conscious mind does not always dissolve emotional conditioning stored deeper in the nervous system and subconscious. Combining practical awareness with subconscious healing bridges that gap.',
      },
    ],
  },
  {
    id: 'sessions',
    label: 'Sessions & Care',
    title: 'What to Expect in Sessions',
    subtitle: 'How safety, pacing, confidentiality and methods are held.',
    image: '/images/nature/forest-canopy.jpg',
    alt: 'Warm sunlight filtering calmly through a dense green forest canopy',
    caption: 'Held safely, respectfully and at your own pace',
    arched: false,
    items: [
      {
        question: 'What therapeutic approaches does Shanthi draw from?',
        answer:
          'Depending on your needs, sessions thoughtfully weave together Rational Emotive Behavioral Therapy (REBT), Psychodynamic insight, Acceptance and Commitment Therapy (ACT), Trauma-Informed Care, Hypnotherapy, Regression Therapy, Inner Child Healing and Life Mastery Coaching.',
      },
      {
        question: 'How many sessions will I need?',
        answer:
          'Every person’s journey is unique. Some people seek focused support around one specific pattern over a handful of sessions, while others prefer deeper ongoing work over several months. Session structure, duration and fees are discussed transparently once we mutually decide to begin.',
      },
      {
        question: 'Are my sessions and personal details confidential?',
        answer:
          'Yes. Privacy, dignity and emotional safety are central to every session. What you share stays strictly confidential and is never shared without your explicit permission, subject to standard safety exceptions required by law.',
      },
      {
        question: 'Is therapy right for urgent medical or psychiatric emergencies?',
        answer:
          'No. While therapeutic and coaching work offers deep emotional support, urgent mental-health crises, medical concerns or psychiatric conditions require immediate care from a qualified doctor, psychiatrist or emergency helpline in your area.',
      },
    ],
  },
  {
    id: 'certification',
    label: 'Certification',
    title: 'Life Coach & Healer Training',
    subtitle: 'For those feeling called to learn, transform and empower others.',
    image: '/images/nature/mountains-sunrise.jpg',
    alt: 'Golden sunrise illuminating tranquil mountain ridges above morning mist',
    caption: 'Stepping forward to hold space for others',
    arched: true,
    items: [
      {
        question: 'Who can join the certification programmes?',
        answer:
          'Shanthi offers two dedicated tracks — Certified Life Coach and Certified Inner Child Healer. They are designed for aspiring coaches, healers, wellness practitioners and individuals who want to deepen their own transformation while learning to guide others responsibly.',
      },
      {
        question: 'Do I need a prior psychology degree to enrol?',
        answer:
          'You do not necessarily need a formal psychology background to begin learning life coaching or inner child facilitation. A genuine commitment to self-awareness, ethical practice and compassionate service is what matters most.',
      },
      {
        question: 'How are upcoming cohort dates, curriculum and fees shared?',
        answer:
          'Programme structure, cohort schedules, mentorship details and enrolment investment are shared directly during your clarity call so you can ask questions and choose the track that aligns best with your path.',
      },
    ],
  },
]

export default function QA() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [openKey, setOpenKey] = useState<string>('getting-started-0')
  const reduceMotion = useReducedMotion()

  const visibleCategories =
    activeCategory === 'all'
      ? categories
      : categories.filter((category) => category.id === activeCategory)

  const toggleItem = (key: string) => {
    setOpenKey((current) => (current === key ? '' : key))
  }

  return (
    <>
      <PageHero
        breadcrumb="Q & A"
        eyebrow="Questions & Answers"
        title="Clarity before you begin."
        description="Honest, plain-language answers to the most common questions about clarity calls, hypnotherapy, regression work, emotional healing and certification."
        image="/images/nature/alpine-lake.jpg"
        alt="A tranquil alpine lake reflecting snow-dusted peaks in clear morning light"
      />

      {/* Category filter bar */}
      <section className="sticky top-[74px] z-30 border-b border-beige/70 bg-ivory/[0.96] py-4 backdrop-blur-md sm:top-[84px]">
        <div className="container-luxe">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:pb-0"
            role="tablist"
            aria-label="Filter questions by topic"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`shrink-0 rounded-full border px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'border-forest-deep bg-forest-deep text-ivory'
                  : 'border-beige bg-white/70 text-espresso/75 hover:border-[#B56852] hover:text-forest-deep'
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => {
                  setActiveCategory(cat.id)
                  setOpenKey(`${cat.id}-0`)
                }}
                className={`shrink-0 rounded-full border px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'border-[#B56852] bg-[#B56852] text-ivory'
                    : 'border-beige bg-white/70 text-espresso/75 hover:border-[#B56852] hover:text-forest-deep'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Nature-framed editorial Q&A categories */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container-luxe space-y-24 sm:space-y-32">
          {visibleCategories.map((cat, catIndex) => {
            const reverse = catIndex % 2 === 1

            return (
              <Reveal key={cat.id} delay={0.05}>
                <div className="grid items-start gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16">
                  {/* Sticky serene nature image */}
                  <div
                    className={`lg:sticky lg:top-40 lg:col-span-5 ${
                      reverse ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="group relative mx-auto max-w-md lg:max-w-none">
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -inset-3 bg-gradient-to-br from-sand via-beige/40 to-champagne/25 opacity-65 blur-xl ${
                          cat.arched
                            ? 'rounded-[180px_180px_2.5rem_2.5rem]'
                            : 'rounded-[2.5rem]'
                        }`}
                      />
                      <div
                        className={`relative overflow-hidden border border-[#B56852]/20 bg-espresso shadow-[0_24px_55px_-22px_rgba(13,43,37,0.32)] ${
                          cat.arched
                            ? 'rounded-[150px_150px_2rem_2rem] sm:rounded-[180px_180px_2.25rem_2.25rem]'
                            : 'rounded-[2rem] sm:rounded-[2.25rem]'
                        }`}
                      >
                        <img
                          src={cat.image}
                          alt={cat.alt}
                          className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] ease-smooth group-hover:scale-105"
                          loading="lazy"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0d2b25]/60 via-transparent to-transparent"
                        />
                        <p className="absolute bottom-5 left-6 right-6 font-display text-lg italic tracking-[0.01em] text-[#f4efe6]/95">
                          {cat.caption}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Accordion list */}
                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="mb-8">
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#9f503b]">
                          0{catIndex + 1} · {cat.label}
                        </span>
                        <span aria-hidden="true" className="h-px w-8 bg-[#B56852]/40" />
                      </div>
                      <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-forest sm:text-4xl">
                        {cat.title}
                      </h2>
                      <p className="mt-3 max-w-xl text-pretty font-sans text-base leading-relaxed text-espresso/75">
                        {cat.subtitle}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {cat.items.map((item, itemIndex) => {
                        const key = `${cat.id}-${itemIndex}`
                        const isOpen = openKey === key
                        const panelId = `qa-panel-${key}`
                        const triggerId = `qa-trigger-${key}`

                        return (
                          <div
                            key={key}
                            className={`rounded-2xl border transition-colors duration-300 ${
                              isOpen
                                ? 'border-[#B56852]/45 bg-white shadow-[0_16px_40px_-24px_rgba(13,43,37,0.22)]'
                                : 'border-beige/80 bg-white/65 hover:border-[#B56852]/30 hover:bg-white/90'
                            }`}
                          >
                            <h3>
                              <button
                                id={triggerId}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => toggleItem(key)}
                                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6"
                              >
                                <span className="font-display text-[1.3rem] font-medium leading-snug text-forest-deep sm:text-[1.45rem]">
                                  {item.question}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                                    isOpen
                                      ? 'rotate-45 border-[#B56852] bg-[#B56852] text-ivory'
                                      : 'border-beige text-[#9f503b]'
                                  }`}
                                >
                                  <span className="absolute h-px w-3.5 bg-current" />
                                  <span className="absolute h-3.5 w-px bg-current" />
                                </span>
                              </button>
                            </h3>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  id={panelId}
                                  role="region"
                                  aria-labelledby={triggerId}
                                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                                  className="overflow-hidden"
                                >
                                  <div className="border-t border-beige/60 px-6 pb-6 pt-4 sm:px-7 sm:pb-7">
                                    <p className="text-pretty font-sans text-[0.96rem] leading-relaxed text-espresso/80">
                                      {item.answer}
                                    </p>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Calm nature closing invitation band */}
      <section className="relative overflow-hidden bg-[#0d2b25] py-24 sm:py-32">
        <img
          src="/images/nature/ocean-horizon.jpg"
          alt="A peaceful ocean horizon bathed in soft golden light"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,43,37,0.78)_0%,rgba(13,43,37,0.62)_50%,rgba(13,43,37,0.88)_100%)]"
        />
        <div className="container-luxe relative z-10 text-center">
          <Reveal light className="mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.24em] text-[#dda96d]">
              <Leaf className="h-3.5 w-3.5" />
              Still Wondering?
            </span>
            <h2 className="mt-5 font-display text-4xl font-light leading-tight text-[#f4efe6] text-balance sm:text-5xl">
              Ask freely on a calm 30-minute clarity call.
            </h2>
            <p className="mt-5 text-pretty font-sans text-base leading-relaxed text-[#f4efe6]/80">
              No question is too small. Bring whatever is on your heart and let us explore the right next step together.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to="/book-call"
                className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-champagne px-8 py-4 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#0d2b25] transition-all duration-500 hover:bg-[#f4efe6] hover:shadow-[0_18px_40px_-14px_rgba(6,22,18,0.5)] sm:text-sm"
              >
                Book a 30 Min Clarity Call
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#f4efe6]/40 bg-[#0d2b25]/25 px-8 py-4 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#f4efe6] backdrop-blur-sm transition-all duration-500 hover:border-[#f4efe6] hover:bg-[#f4efe6]/10 sm:text-sm"
              >
                Send a Message
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
