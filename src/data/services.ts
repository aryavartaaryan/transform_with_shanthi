/**
 * Service & programme data — all seven programmes in Shanthi Akula's exact order.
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
    slug: 'hypnotherapy',
    title: 'Hypnotherapy',
    eyebrow: 'Subconscious Healing',
    summary:
      'Guiding individuals into a deeper state of trance to access the subconscious mind, identify root causes and work through limiting beliefs, emotional blocks and unresolved trauma.',
    intro:
      'Guiding individuals into a deeper state of trance to access the subconscious mind, identify root causes and work through limiting beliefs, emotional blocks and unresolved trauma. Using subconscious techniques, we work towards releasing unwanted patterns, addressing phobias and addictions, and supporting emotional well-being and positive behavioural changes.',
    highlights: [
      {
        title: 'Deep Trance & Root Causes',
        description:
          'A safe, guided state of deep relaxation to quiet everyday noise, access the subconscious mind and uncover what drives repeating struggles.',
      },
      {
        title: 'Releasing Blocks & Patterns',
        description:
          'Using subconscious techniques to work through limiting beliefs, emotional blocks, unresolved trauma, phobias and unwanted habits.',
      },
      {
        title: 'Positive Behavioural Change',
        description:
          'Supporting lasting emotional well-being, calmer responses and healthier daily patterns tailored to the goals you bring to therapy.',
      },
    ],
    disclaimer:
      'Hypnotherapy is a complementary, supportive practice and not a substitute for medical or psychiatric treatment. Hypnosis is not sleep, and you remain in control throughout a session. It is not suitable for everyone; suitability is assessed individually.',
  },
  {
    slug: 'past-life-regression',
    title: 'Past Life Regression Therapy',
    eyebrow: 'Exploratory Therapy',
    summary:
      'Going back in time to explore the roots of recurring patterns, unexplained emotions and deep-rooted experiences, addressing underlying causes and gaining insights for future life progression.',
    intro:
      'Going back in time to explore the roots of recurring patterns, unexplained emotions and deep-rooted experiences, addressing underlying causes and gaining insights for future life progression. A guided journey into your subconscious to explore past-life memories, emotional connections and experiences that may offer a new perspective on your present life.',
    highlights: [
      {
        title: 'Insight & Reflection',
        description:
          'A guided journey into your subconscious mind — exploring narratives, emotional connections and patterns that may offer a new perspective on the present.',
      },
      {
        title: 'Generational Patterns',
        description:
          'An invitation to reflect on the roots of recurring patterns, unexplained emotions and deeply ingrained beliefs with thoughtful support.',
      },
      {
        title: 'Future Life Progression',
        description:
          'Gaining clarity on life purpose, relationships and personal growth from an interconnected view of past, present and future.',
      },
    ],
    disclaimer:
      'Past-life regression is an exploratory, reflective therapeutic approach. Memories accessed during regression are not scientifically verified as factual events. It is not a medical cure and no specific outcome or healing result is guaranteed.',
  },
  {
    slug: 'narcissistic-abuse-recovery',
    title: 'Breakthrough from Narcissistic Abuse',
    eyebrow: 'Recovery & Rebuild',
    summary:
      'A 6-Step Proven-to-Work Framework to help you recover, move on, heal and date smart after narcissistic relationships so you can rebuild confidence and attract conscious love.',
    intro:
      'A 6-Step Proven-to-Work Framework that will help you recover, move on, heal and date smart after narcissistic relationships so you can rebuild your confidence and attract conscious love. Understand manipulation, break emotional dependency, establish healthy boundaries and rediscover the person you were before the relationship.',
    highlights: [
      {
        title: 'Understand Manipulation',
        description:
          'Make the invisible visible — recognising gaslighting, covert manipulation and the emotional dynamics that keep survivors stuck.',
      },
      {
        title: 'Break Emotional Dependency',
        description:
          'Gently untangle trauma bonds, establish firm, healthy boundaries and reclaim your emotional independence.',
      },
      {
        title: 'Rebuild & Attract Conscious Love',
        description:
          'Rediscover the person you were before the relationship, rebuild confidence and step forward ready to date smart.',
      },
    ],
    disclaimer:
      'Recovery is a personal journey and outcomes vary. Nothing on this page implies that any specific technique guarantees healing or that you are responsible for the abuse you experienced. If you are in an abusive situation, please prioritise your safety and seek local support.',
  },
  {
    slug: 'life-mastery-coaching',
    title: 'Life Mastery Coaching',
    eyebrow: 'Bespoke Coaching',
    summary:
      'Facilitating clients in finding purpose, achieving goals, managing relationships and improving their financial well-being to ensure overall progress and greater fulfilment.',
    intro:
      "Facilitating clients in finding purpose, achieving goals, managing relationships and improving their financial well-being to ensure overall progress and attain greater fulfilment in life. Discover your strengths, overcome self-limiting beliefs and take charge of your life's direction. Create clarity around your goals and move towards a more purposeful and fulfilling future.",
    highlights: [
      {
        title: 'Tailored Approach',
        description:
          'Each coaching journey is uniquely crafted to align with your strengths, aspirations and life direction.',
      },
      {
        title: 'Purpose & Goal Clarity',
        description:
          'Create sharp clarity around meaningful goals and build an accountable framework for consistent progress.',
      },
      {
        title: 'Relationships & Financial Well-being',
        description:
          'Strengthen interpersonal dynamics while cultivating healthier mindsets and habits around money and stability.',
      },
      {
        title: 'Sustainable Results',
        description:
          'Overcome self-limiting beliefs and build sustainable practices that lead to lasting fulfilment.',
      },
    ],
  },
  {
    slug: 'inner-child-healing',
    title: 'Inner Child Healing',
    eyebrow: 'Emotional Healing',
    summary:
      'See yourself differently — through the eyes of your inner child. Reconnect with your younger self, explore unmet needs and begin nurturing the parts of you that need attention.',
    intro:
      'We often give the best advice to others but struggle to offer the same understanding to ourselves. Inner Child Healing gives you an opportunity to see yourself differently — through the eyes of your inner child. Through guided inner child work, subconscious techniques and emotional healing practices, reconnect with your younger self, explore emotional wounds, unmet needs and limiting beliefs, and begin nurturing the parts of you that need attention.',
    highlights: [
      {
        title: 'Compassionate Self-Connection',
        description:
          'Move beyond self-criticism by offering your younger self the same warmth, patience and understanding you freely extend to others.',
      },
      {
        title: 'Exploring Emotional Wounds',
        description:
          'Gently surface unmet childhood needs, early emotional imprints and silent beliefs that still influence adult choices.',
      },
      {
        title: 'Subconscious Reparenting',
        description:
          'Guided inner child work and subconscious techniques to nurture neglected parts of yourself and foster lasting inner security.',
      },
    ],
    disclaimer:
      'Inner Child Healing is a reflective and supportive emotional healing practice. It is not a substitute for medical or psychiatric care, and individual experiences vary.',
  },
  {
    slug: 'life-relationship-patterns',
    title: 'Breakthrough from Life & Relationship Patterns',
    eyebrow: 'Pattern Transformation',
    summary:
      'Turn your breakdown into a breakthrough. Bring hidden subconscious beliefs, emotional triggers and past experiences to the surface to break unhealthy cycles.',
    intro:
      'Everyone reaches a point where life or relationships can feel like a breakdown. But what if that becomes the starting point of your breakthrough? By bringing hidden subconscious beliefs, emotional triggers and past experiences to the surface, we work towards rewiring and reprogramming your subconscious mind to break unhealthy cycles, transform repeating patterns and create a different future for yourself.',
    highlights: [
      {
        title: 'Uncover Hidden Triggers',
        description:
          'Bring buried emotional triggers, conditioning and unspoken beliefs into clear conscious awareness.',
      },
      {
        title: 'Subconscious Rewiring',
        description:
          'Targeted inner work aimed at reprogramming outdated beliefs that quietly recreate the same relationship or life outcomes.',
      },
      {
        title: 'Breaking Repeating Cycles',
        description:
          'Step out of unhealthy loops with grounded self-awareness and create a deliberate, healthier path forward.',
      },
    ],
    disclaimer:
      'Personal transformation unfolds at each individual’s own pace. Sessions support self-awareness and behavioural change and are not a substitute for medical or psychiatric care.',
  },
  {
    slug: 'certification-programmes',
    title: 'Become a Life Coach or an Inner Child Healer',
    eyebrow: 'Professional Certification',
    summary:
      'Explore professional certification programmes by Shanthi Akula — Become a Certified Life Coach or a Certified Inner Child Healer. Learn. Transform. Empower Others.',
    intro:
      'Do you aspire to become a Life Coach or an Inner Child Healer? Explore professional certification programmes by Shanthi Akula and take your first step towards becoming a practitioner who helps others create meaningful transformations. Learn. Transform. Empower Others.',
    highlights: [
      {
        title: 'A. Become a Certified Life Coach',
        description:
          'Learn life coaching techniques, practical tools and approaches to help individuals gain clarity, overcome personal challenges, set meaningful goals and create positive changes in their lives.',
      },
      {
        title: 'B. Become a Certified Inner Child Healer',
        description:
          'Learn inner child healing techniques, subconscious approaches and guided practices to help individuals explore childhood experiences, understand emotional wounds and work towards emotional healing and self-discovery.',
      },
    ],
    disclaimer:
      'Programme structure, cohort schedules and certification details are shared directly during your discovery call so you can choose the track that aligns with your goals.',
  },
]

export const getService = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug)
