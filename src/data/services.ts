/**
 * Service data — content preserved and reorganized from the existing website
 * (shanthiakula.graphy.com). No services removed; no claims invented.
 * Claims flagged during the audit are framed carefully (see DISCLAIMER fields).
 */

export interface Service {
  slug: string
  title: string
  eyebrow: string
  summary: string
  intro: string
  highlights: { title: string; description: string }[]
  /** Optional cautionary/ethical framing shown on the page */
  disclaimer?: string
}

export const services: Service[] = [
  {
    slug: 'life-mastery-coaching',
    title: 'Life Mastery Coaching',
    eyebrow: 'Bespoke Coaching',
    summary:
      'A transformative path toward your fullest potential — purpose, goals, relationships and financial well-being, guided toward a harmonious, thriving life.',
    intro:
      "Welcome to the journey of Life Mastery. Shanthi's mission is to guide you on a transformative path toward unlocking your fullest potential, achieving profound personal growth, and embracing a life filled with purpose and fulfillment — navigating the intricate threads of purpose, goal achievement, relationship management and financial well-being to create a harmonious and thriving life.",
    highlights: [
      {
        title: 'Tailored Approach',
        description:
          'Each coaching journey is uniquely crafted to suit your individual needs and aspirations.',
      },
      {
        title: 'Accountability',
        description:
          'A supportive framework that encourages accountability, ensuring consistent progress towards your goals.',
      },
      {
        title: 'Empowerment',
        description:
          "Tools and insights that help you take charge of your life and navigate challenges with confidence.",
      },
      {
        title: 'Sustainable Results',
        description:
          'Habits and practices that lead to lasting positive change and continuous growth.',
      },
    ],
  },
  {
    slug: 'past-life-regression',
    title: 'Past Life Regression Therapy',
    eyebrow: 'Exploratory Therapy',
    summary:
      'A contemplative journey across time — exploring the depths of self-understanding through guided regression, with thoughtful, non-judgmental support.',
    intro:
      'Journey Across Time: Explore the Depths of Self-Understanding. Embarking on the journey of self-discovery is a profound and transformative endeavor, and Past Life Regression Therapy serves as a unique gateway to explore the depths of our being. Whether approached from a spiritual or psychological standpoint, it offers a contemplative lens for reflection, self-awareness and healing.',
    highlights: [
      {
        title: 'Insight & Reflection',
        description:
          'A guided exploration of the subconscious mind — uncovering narratives, patterns and emotions that may shape present-day experiences.',
      },
      {
        title: 'Generational Patterns',
        description:
          'An invitation to reflect on the roots of generational patterns and deeply ingrained beliefs, with support and context.',
      },
      {
        title: 'Holistic Perspective',
        description:
          'Clarity on life purpose, relationships and personal growth from an interconnected view of past, present and future.',
      },
    ],
    disclaimer:
      'Past-life regression is an exploratory, reflective therapeutic approach. Memories accessed during regression are not scientifically verified as factual events. It is not a medical cure and no specific outcome or healing result is guaranteed. The illustrative examples shared on this page describe individual experiences and should not be understood as typical or assured results.',
  },
  {
    slug: 'narcissistic-abuse-recovery',
    title: 'Breakthrough from Narcissistic Abuse',
    eyebrow: 'Recovery & Rebuild',
    summary:
      'A compassionate, step-by-step framework to help you recognise, recover from and move beyond narcissistic relationships — healing with strength and clarity.',
    intro:
      'You can\'t change what you can\'t see. The Breakthrough Program supports you through extensive therapy and transformative techniques, helping you understand the patterns that keep you stuck, reprogram limiting subconscious beliefs, and liberate yourself from toxic generational patterns of the past.',
    highlights: [
      {
        title: 'Understanding the Patterns',
        description:
          'Make the invisible visible — recognising manipulation, gaslighting and the effects of childhood emotional neglect on your relationships.',
      },
      {
        title: 'Boundaries & Well-being',
        description:
          'Practical strategies to set boundaries, protect your well-being and communicate assertively in difficult dynamics.',
      },
      {
        title: 'Empowerment & Rebuild',
        description:
          'Reclaim your sense of self-worth, rebuild confidence and become a healthy role model for the life you choose to lead.',
      },
    ],
    disclaimer:
      'Recovery is a personal journey and outcomes vary. Nothing on this page implies that any specific technique guarantees healing or that you are responsible for the abuse you experienced. If you are in an abusive situation, please prioritise your safety and seek local support.',
  },
  {
    slug: 'hypnotherapy',
    title: 'Hypnotherapy',
    eyebrow: 'Guided Relaxation',
    summary:
      'A focused, trance-like state of deep relaxation used supportively to access inner resources and support change — offered as part of Shanthi\'s therapeutic toolkit.',
    intro:
      'Hypnotherapy is offered by Shanthi as part of her therapeutic toolkit. Through guided relaxation and focused attention, hypnotherapy creates a natural state of deep calm in which the mind becomes more receptive to constructive suggestion, inner resources and new perspectives. It is used supportively alongside her other approaches — never as a replacement for medical care.',
    highlights: [
      {
        title: 'Deep Relaxation',
        description:
          'A safe, natural state of calm that helps quiet the noise of everyday stress and opens access to the subconscious mind.',
      },
      {
        title: 'Supportive Change',
        description:
          'Reinforces the goals you bring to therapy — new coping patterns, calmer responses and a stronger sense of self.',
      },
      {
        title: 'Integrated Care',
        description:
          'Used thoughtfully alongside coaching, regression therapy and evidence-informed approaches — tailored to what you need.',
      },
    ],
    disclaimer:
      'Hypnotherapy is a complementary, supportive practice and not a substitute for medical or psychiatric treatment. Hypnosis is not sleep, and you remain in control throughout a session. It is not suitable for everyone; suitability is assessed individually. No clinical claims or certifications are implied beyond what has been verified with Shanthi.',
  },
]

export const getService = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug)
