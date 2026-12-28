/**
 * Long-form service & programme page content for all seven programmes.
 * Claims flagged in the audit are framed with appropriate context and disclaimers.
 */

export interface ContentBlock {
  type: 'paragraph' | 'heading' | 'list' | 'quote' | 'notice'
  text?: string
  items?: string[]
}

export interface ServicePage {
  hero: {
    eyebrow: string
    title: string
    description: string
    image: string
    alt: string
  }
  body: ContentBlock[]
}

export const servicePages: Record<string, ServicePage> = {
  'hypnotherapy': {
    hero: {
      eyebrow: 'Hypnotherapy',
      title: 'Deep calm, from which change can grow.',
      description: 'Guiding individuals into a deeper state of trance to access the subconscious mind, identify root causes and work through limiting beliefs, emotional blocks and unresolved trauma.',
      image: '/images/nature/forest-light.jpg',
      alt: 'Sunlight filtering through a dense green forest',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Guiding individuals into a deeper state of trance to access the subconscious mind, identify root causes and work through limiting beliefs, emotional blocks and unresolved trauma. Using subconscious techniques, we work towards releasing unwanted patterns, addressing phobias and addictions, and supporting emotional well-being and positive behavioural changes.',
      },
      {
        type: 'notice',
        text: 'Hypnotherapy is a complementary, supportive practice and not a substitute for medical or psychiatric treatment. Hypnosis is not sleep — you remain aware and in control throughout a session. It is not suitable for everyone, and suitability is assessed individually.',
      },
      {
        type: 'heading',
        text: 'What a Session Is Like',
      },
      {
        type: 'paragraph',
        text: 'A hypnotherapy session begins with a conversation about what you would like to work on. Shanthi then guides you into a state of deep, comfortable relaxation — a natural, trance-like state you have likely experienced many times before, such as the moment of drifting between wakefulness and sleep. In this state, the mind is relaxed and receptive, and Shanthi works with the suggestions, imagery and resources agreed together. You remain in control at every point, and the session ends gently back to full wakefulness.',
      },
      {
        type: 'heading',
        text: 'How It Supports Change',
      },
      {
        type: 'list',
        items: [
          'Deep Relaxation: a safe, natural state of calm that helps quiet the noise of everyday stress and opens access to the subconscious mind.',
          'Root-Cause Exploration: identifying limiting beliefs, emotional blocks and unresolved experiences driving recurring challenges.',
          'Releasing Unwanted Patterns: working supportively on phobias, habits, addictions and emotional triggers.',
          'Integrated Care: used thoughtfully alongside coaching, regression therapy and evidence-informed approaches, tailored to what you need.',
        ],
      },
      {
        type: 'heading',
        text: 'Suitability & Care',
      },
      {
        type: 'paragraph',
        text: "Hypnotherapy is offered as part of a broader therapeutic plan and is not used in isolation for serious mental-health conditions. Suitability is assessed individually during your discovery call and sessions, and any concerns about medical or psychiatric symptoms are always directed to qualified medical care. Hypnotherapy can be combined with other approaches in Shanthi's toolkit — such as REBT, ACT, trauma-informed care and regression therapy — depending on your needs.",
      },
    ],
  },

  'past-life-regression': {
    hero: {
      eyebrow: 'Past Life Regression Therapy',
      title: 'Journey across time — explore the depths of self-understanding.',
      description: 'Going back in time to explore the roots of recurring patterns, unexplained emotions and deep-rooted experiences, addressing underlying causes and gaining insights for future life progression.',
      image: '/images/nature/waterfall-stream.jpg',
      alt: 'A waterfall surrounded by lush green mountains',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Going back in time to explore the roots of recurring patterns, unexplained emotions and deep-rooted experiences, addressing underlying causes and gaining insights for future life progression. A guided journey into your subconscious to explore past-life memories, emotional connections and experiences that may offer a new perspective on your present life.',
      },
      {
        type: 'notice',
        text: 'Past-life regression is an exploratory, reflective therapeutic approach. Memories accessed during regression are not scientifically verified as factual events. It is not a medical cure and no specific outcome or healing result is guaranteed.',
      },
      {
        type: 'heading',
        text: 'Healing Through Time',
      },
      {
        type: 'paragraph',
        text: 'Past Life Regression allows us to see beyond the confusion and illusions of this life and bring about a healing of the past that resonates into our present. Present-day experiences can sometimes carry the echo of older wounds: panic attacks, emotional outbursts, blocked feelings, numbness, unexplained physical pain, phobias, obsessions, nightmares or recurring relationship problems. Regression offers a calm, supported space to explore them with context and reflection.',
      },
      {
        type: 'heading',
        text: 'An Intriguing Interplay of Memory & Formation',
      },
      {
        type: 'paragraph',
        text: 'Scientists have documented the early developmental stages of life, including the "Eight Cell Stage of Life" at approximately 95 hours (3.9 days), when the genetic blueprint of human DNA becomes activated and the characteristics that make us who and what we are begin to form. Within this contemplative framework, past-life information is understood by some as accessible data content that may be transmitted to the human being at this early stage. This is presented here as a perspective within the modality — not as scientifically established fact.',
      },
      {
        type: 'heading',
        text: 'Stories of Liberation',
      },
      {
        type: 'paragraph',
        text: 'The examples below are illustrative reflections shared to illuminate the vast subject of Past Life Regression Therapy. They describe individual experiences and should not be understood as typical or assured results.',
      },
      {
        type: 'list',
        items: [
          'Resolving Chronic Pain — Kalavathi: after years of chronic lower back pain, a regression session brought a recalled past-life injury to awareness. By revisiting and reflecting on the source of her pain and releasing associated emotions, she experienced a significant reduction in her chronic back pain in her current life.',
          'Healing Trauma from War — Harnika: despite having no direct personal experiences of war, she struggled with severe anxiety and nightmares. In regression, she recalled a past life in which she had been a soldier facing traumatic events. By revisiting and processing these memories, her anxiety significantly decreased and her nightmares gradually subsided.',
          'Releasing Phobias — Arun: an inexplicable and intense fear of drowning. Through regression, he revisited a past life in which he had drowned. By acknowledging and releasing the emotions tied to that experience, his phobia diminished and he was able to enjoy water-related activities without overwhelming fear.',
          'Overcoming Relationship Patterns — Murali: a consistent pattern of betrayal and heartbreak in romantic relationships. Through regression, he uncovered a series of past lives with similar relationship dynamics. Acknowledging these patterns and understanding their roots empowered him to break the cycle and cultivate healthier connections in his present life.',
          'Understanding Family Dynamics — Jaya: strained relationships with certain family members. Regression revealed deep-seated conflicts from a previous lifetime involving these individuals. Understanding the historical context and dynamics helped her navigate and improve her relationships in her current life.',
        ],
      },
      {
        type: 'notice',
        text: 'These examples are illustrative. Past-life memories are not scientifically verified events, and individual experiences vary. No cure or guaranteed result is promised or implied.',
      },
    ],
  },

  'narcissistic-abuse-recovery': {
    hero: {
      eyebrow: 'Breakthrough from Narcissistic Abuse',
      title: 'Rebuild your confidence and attract conscious love.',
      description: 'A 6-Step Proven-to-Work Framework that will help you recover, move on, heal and date smart after narcissistic relationships.',
      image: '/images/nature/ocean-horizon.jpg',
      alt: 'A calm, cinematic ocean horizon at golden hour',
    },
    body: [
      {
        type: 'paragraph',
        text: 'A 6-Step Proven-to-Work Framework that will help you recover, move on, heal and date smart after narcissistic relationships so you can rebuild your confidence and attract conscious love. Understand manipulation, break emotional dependency, establish healthy boundaries and rediscover the person you were before the relationship.',
      },
      {
        type: 'notice',
        text: 'Recovery is a personal journey, outcomes vary, and no specific technique guarantees healing. If you are in an abusive situation, please prioritise your safety and contact local emergency or support services.',
      },
      {
        type: 'heading',
        text: "It's Not You — It's Your Programming",
      },
      {
        type: 'paragraph',
        text: 'Up until the age of seven, children absorb what they observe consistently over time as their default blueprint for relationships, self-worth and safety. Unless you awaken and learn to reprogram those subconscious patterns, life can continue to mirror past wounds. With the Breakthrough Program, extensive therapy and transformative techniques, you can work toward liberating yourself from painful cycles and becoming a magnet for authentic love and healthier relationships.',
      },
      {
        type: 'heading',
        text: 'Understanding Narcissistic Abuse',
      },
      {
        type: 'paragraph',
        text: 'Narcissism is a personality trait characterised by excessive self-importance and a constant need for admiration. Narcissists often lack empathy, and their actions can leave people entangled in manipulation, gaslighting and emotional turmoil — eroding self-esteem and leaving survivors questioning their reality and worth. Breaking free involves understanding the patterns, breaking emotional dependency, setting firm boundaries and rebuilding trust in yourself.',
      },
      {
        type: 'heading',
        text: 'Frequently Asked Questions',
      },
      {
        type: 'heading',
        text: 'Why do narcissists refuse your true love, when all they want is to be deeply loved, heard and cared for themselves?',
      },
      {
        type: 'paragraph',
        text: 'Genuine intimacy can trigger deep unresolved defensiveness and trauma, leading them to push away and undermine the very people who care most. Survivors are often drawn in by deceptive promises that feel deeply real at the beginning. Awareness is the first step toward breaking free: understanding that it was not you, and that you are not alone — followed by actionable healing steps to move forward.',
      },
      {
        type: 'heading',
        text: "Why don't victims of narcissistic abuse leave as the abuse increases?",
      },
      {
        type: 'paragraph',
        text: 'If abuse were obvious from the start, leaving would be straightforward. Instead, it typically escalates gradually after an initial phase of affection, gifts and intense attention. Over time lives become enmeshed with shared homes, histories and families, making departure deeply daunting. Identifying the pattern with compassion and support is the vital turning point.',
      },
      {
        type: 'heading',
        text: 'Why are narcissists secretive, and why do they lie unnecessarily — even about irrelevant things?',
      },
      {
        type: 'paragraph',
        text: 'Defensive secrecy and dishonesty often serve to protect a fragile ego from accountability or criticism, shifting blame away from their actions. Recognising these cycles clearly — alongside rebuilding your self-worth and boundaries — helps you step out of manipulation and make conscious relationship choices ahead.',
      },
      {
        type: 'notice',
        text: 'Nothing on this page implies that you are responsible for the abuse you experienced, and no therapeutic outcome is guaranteed. If you are in immediate danger, please contact your local emergency or domestic violence support services.',
      },
    ],
  },

  'life-mastery-coaching': {
    hero: {
      eyebrow: 'Life Mastery Coaching',
      title: 'A life by design — not by default.',
      description: 'Facilitating clients in finding purpose, achieving goals, managing relationships and improving their financial well-being to attain greater fulfilment in life.',
      image: '/images/nature/forest-path.jpg',
      alt: 'A peaceful path winding through a lush green forest',
    },
    body: [
      {
        type: 'paragraph',
        text: "Facilitating clients in finding purpose, achieving goals, managing relationships and improving their financial well-being to ensure overall progress and attain greater fulfilment in life. Discover your strengths, overcome self-limiting beliefs and take charge of your life's direction. Create clarity around your goals and move towards a more purposeful and fulfilling future.",
      },
      {
        type: 'heading',
        text: 'Why Choose Life Mastery Coaching',
      },
      {
        type: 'list',
        items: [
          'Tailored Approach: Each coaching journey is uniquely crafted to suit your individual needs and aspirations.',
          'Accountability: A supportive framework that encourages accountability, ensuring consistent progress towards your goals.',
          'Empowerment: You gain the tools and insights needed to take charge of your life and navigate challenges with confidence.',
          'Sustainable Results: Together, we build habits and practices that lead to lasting positive change and continuous growth.',
        ],
      },
      {
        type: 'quote',
        text: 'Dream big. Live even bigger. Shanthi specialises in crafting flexible and independent lifestyles — every moment of the journey intentional, offering the freedom to savour what truly matters.',
      },
      {
        type: 'heading',
        text: 'The Pillars of Life Mastery',
      },
      {
        type: 'heading',
        text: 'Discovering Purpose',
      },
      {
        type: 'paragraph',
        text: 'At the core of this work lies the exploration and understanding of your unique purpose. Together, we delve into the depths of your passions, values, and aspirations, unveiling what truly ignites your soul and aligns every action with your authentic self.',
      },
      {
        type: 'heading',
        text: 'Achieving Goals',
      },
      {
        type: 'paragraph',
        text: 'Whether you aspire to advance your career, enhance personal relationships, or begin a new chapter, strategic support and SMART goal-setting help turn meaningful intentions into tangible realities.',
      },
      {
        type: 'heading',
        text: 'Vision Board Workshops',
      },
      {
        type: 'paragraph',
        text: 'Interactive visualization sessions where you craft a clear visual representation of your goals, dreams and aspirations — aligning intention with focused daily action.',
      },
      {
        type: 'heading',
        text: 'Managing Relationships',
      },
      {
        type: 'paragraph',
        text: 'Navigate interpersonal dynamics, deepen communication skills, establish healthy boundaries and foster lasting bonds across family, marriage, in-laws and personal connections.',
      },
      {
        type: 'heading',
        text: 'Stress Reduction & Financial Well-being',
      },
      {
        type: 'paragraph',
        text: 'Build practical stress resilience alongside a healthier relationship with money — creating stability, clarity and freedom to pursue what truly matters in your life.',
      },
      {
        type: 'notice',
        text: 'Coaching supports personal growth and goal achievement. It is not a substitute for medical or psychiatric care, and no specific outcome is guaranteed.',
      },
    ],
  },

  'inner-child-healing': {
    hero: {
      eyebrow: 'Inner Child Healing',
      title: 'See yourself through the eyes of your inner child.',
      description: 'Reconnect with your younger self, explore emotional wounds, unmet needs and limiting beliefs, and begin nurturing the parts of you that need attention.',
      image: '/images/nature/wildflower-meadow.jpg',
      alt: 'Warm golden light shining across a gentle meadow of blooming wildflowers',
    },
    body: [
      {
        type: 'paragraph',
        text: 'We often give the best advice to others but struggle to offer the same understanding to ourselves. Inner Child Healing gives you an opportunity to see yourself differently — through the eyes of your inner child. Through guided inner child work, subconscious techniques and emotional healing practices, reconnect with your younger self, explore emotional wounds, unmet needs and limiting beliefs, and begin nurturing the parts of you that need attention.',
      },
      {
        type: 'quote',
        text: 'We often give the best advice to others — Inner Child Healing invites you to finally offer that same gentleness and understanding to yourself.',
      },
      {
        type: 'heading',
        text: 'What Inner Child Healing Explores',
      },
      {
        type: 'list',
        items: [
          'Reconnecting With Your Younger Self: gently acknowledging the child within and listening without judgement to what they experienced and needed.',
          'Emotional Wounds & Unmet Needs: recognising how early experiences continue to shape emotional reactions, self-worth and adult relationships.',
          'Shifting Limiting Beliefs: identifying silent stories of "not enough" or self-blame formed in childhood and replacing them with compassion.',
          'Subconscious & Emotional Practices: guided inner child work designed to nurture neglected parts of you and restore a grounded sense of safety.',
        ],
      },
      {
        type: 'heading',
        text: 'Who This Journey Supports',
      },
      {
        type: 'paragraph',
        text: 'Inner Child Healing is especially meaningful if you find yourself overly critical of yourself, struggling to say no, carrying unexplained emotional heaviness, or repeating relationship dynamics rooted in seeking approval. Each session moves gently at your pace, held in a warm, non-judgemental space.',
      },
      {
        type: 'notice',
        text: 'Inner Child Healing is a reflective, supportive practice focused on emotional awareness and self-compassion. It is not a substitute for medical or psychiatric treatment, and individual experiences vary.',
      },
    ],
  },

  'life-relationship-patterns': {
    hero: {
      eyebrow: 'Breakthrough from Life & Relationship Patterns',
      title: 'What if your breakdown is the start of your breakthrough?',
      description: 'Bring hidden subconscious beliefs, emotional triggers and past experiences to the surface — and work towards breaking unhealthy cycles to create a different future.',
      image: '/images/nature/river-aerial.jpg',
      alt: 'Aerial view of a clear turquoise river winding through a deep green forest',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Everyone reaches a point where life or relationships can feel like a breakdown. But what if that becomes the starting point of your breakthrough? By bringing hidden subconscious beliefs, emotional triggers and past experiences to the surface, we work towards rewiring and reprogramming your subconscious mind to break unhealthy cycles, transform repeating patterns and create a different future for yourself.',
      },
      {
        type: 'quote',
        text: 'Everyone reaches a point where life or relationships can feel like a breakdown. What if that becomes the starting point of your breakthrough?',
      },
      {
        type: 'heading',
        text: 'How Repeating Patterns Shift',
      },
      {
        type: 'list',
        items: [
          'Bringing Patterns to Light: identifying the recurring choices, emotional triggers and relationship loops that keep returning in new forms.',
          'Exploring Subconscious Beliefs: tracing how past experiences quietly wired survival responses and expectations about love, trust and self-worth.',
          'Rewiring & Reprogramming: working through subconscious techniques and reflective practice to respond consciously rather than react from old conditioning.',
          'Creating a Different Future: building clearer boundaries, emotional steadiness and intentional choices across life and relationships.',
        ],
      },
      {
        type: 'heading',
        text: 'From Awareness to Lasting Change',
      },
      {
        type: 'paragraph',
        text: 'Insight alone often explains why a pattern happens — yet deep change begins when the subconscious associations behind it are gently reworked. Together, we combine deep emotional exploration with grounded everyday practices so that new patterns hold steady in real life.',
      },
      {
        type: 'notice',
        text: 'Breakthrough sessions support self-awareness, emotional regulation and behavioural change. They are not a substitute for medical or psychiatric care, and personal progress varies from person to person.',
      },
    ],
  },

  'certification-programmes': {
    hero: {
      eyebrow: 'Professional Certification Programmes',
      title: 'Learn. Transform. Empower Others.',
      description: 'Do you aspire to become a Life Coach or an Inner Child Healer? Take your first step towards becoming a practitioner who helps others create meaningful transformations.',
      image: '/images/nature/alpine-lake.jpg',
      alt: 'Crystal-clear emerald alpine lake reflecting sunlit mountain peaks',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Do you aspire to become a Life Coach or an Inner Child Healer? Explore professional certification programmes by Shanthi Akula and take your first step towards becoming a practitioner who helps others create meaningful transformations.',
      },
      {
        type: 'heading',
        text: 'A. Become a Certified Life Coach',
      },
      {
        type: 'paragraph',
        text: 'Learn life coaching techniques, practical tools and approaches to help individuals gain clarity, overcome personal challenges, set meaningful goals and create positive changes in their lives.',
      },
      {
        type: 'list',
        items: [
          'Foundational and advanced life coaching techniques you can apply immediately in real sessions.',
          'Practical frameworks for helping clients gain clarity, shift limiting beliefs and set meaningful goals.',
          'Structured approaches to holding supportive, accountable space for lasting positive change.',
        ],
      },
      {
        type: 'heading',
        text: 'B. Become a Certified Inner Child Healer',
      },
      {
        type: 'paragraph',
        text: 'Learn inner child healing techniques, subconscious approaches and guided practices to help individuals explore childhood experiences, understand emotional wounds and work towards emotional healing and self-discovery.',
      },
      {
        type: 'list',
        items: [
          'Guided inner child healing techniques and compassionate facilitation practices.',
          'Subconscious approaches for exploring childhood experiences, unmet needs and emotional imprints.',
          'Tools to support individuals thoughtfully through emotional healing and self-discovery.',
        ],
      },
      {
        type: 'quote',
        text: 'Learn. Transform. Empower Others.',
      },
      {
        type: 'notice',
        text: 'Book a free 30-minute discovery call to learn about upcoming cohort dates, programme structure and which certification track best aligns with your path.',
      },
    ],
  },
}
