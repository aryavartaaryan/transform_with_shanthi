/**
 * Long-form service page content — preserved and reorganized from the existing
 * service pages on shanthiakula.graphy.com. Claims flagged in the audit are
 * framed with appropriate context and disclaimers.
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
  'life-mastery-coaching': {
    hero: {
      eyebrow: 'Life Mastery Coaching',
      title: 'A life by design — not by default.',
      description: 'Dream big. Live even bigger. A transformative coaching journey toward your fullest potential, purpose and lasting fulfillment.',
      image: '/images/nature/forest-path.jpg',
      alt: 'A peaceful path winding through a lush green forest',
    },
    body: [
      {
        type: 'paragraph',
        text: `Welcome to the Journey of Life Mastery. As a Life Mastery Coach, Shanthi's mission is to guide you on a transformative path toward unlocking your fullest potential, achieving profound personal growth, and embracing a life filled with purpose and fulfillment. Here, we embark on a journey together, navigating the intricate threads of purpose, goal achievement, relationship management, and financial well-being to create a harmonious and thriving life.`,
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
        text: 'At the core of this work lies the exploration and understanding of your unique purpose. Together, we delve into the depths of your passions, values, and aspirations, unveiling the essence of what truly ignites your soul. Through introspective exercises and meaningful conversations, we illuminate the path to a purpose-driven life, where every action aligns with your authentic self.',
      },
      {
        type: 'heading',
        text: 'Achieving Goals',
      },
      {
        type: 'paragraph',
        text: 'Goals are the milestones that shape the trajectory of our lives. Whether you aspire to advance your career, enhance personal relationships, or embark on a new adventure, guidance, support, and strategic planning are provided. Together, we set SMART goals — Specific, Measurable, Achievable, Relevant, Time-Bound — and work collaboratively to turn your dreams into achievable, tangible realities.',
      },
      {
        type: 'heading',
        text: 'Vision Board Workshops',
      },
      {
        type: 'paragraph',
        text: 'Unleash the power of visualization with Vision Board Workshops. As your guide, Shanthi facilitates interactive sessions where you craft a visual representation of your goals, dreams, and aspirations. By aligning your intentions with tangible images, the stage is set for manifestation and transformation.',
      },
      {
        type: 'heading',
        text: 'Managing Relationships',
      },
      {
        type: 'paragraph',
        text: 'Thriving relationships form the foundation of a fulfilling life. You are supported in navigating the complexities of interpersonal dynamics, enhancing communication skills, and fostering meaningful connections. Whether improving existing relationships or forging new ones, strategies are explored to create positive, lasting bonds that contribute to your overall well-being.',
      },
      {
        type: 'heading',
        text: 'Dealing with In-Laws & Challenging Relationships',
      },
      {
        type: 'paragraph',
        text: 'Navigating complex relationships — especially with in-laws or other challenging dynamics — demands a delicate balance of empathy, communication, and boundary-setting. Together, we explore effective communication strategies, establish healthy boundaries, and foster mutual understanding. Whether managing expectations, resolving conflict, or building stronger connections, this journey empowers you with the tools needed to navigate challenging relationships with newfound confidence and harmony — transforming challenges into opportunities for growth and connection.',
      },
      {
        type: 'heading',
        text: 'Stress Reduction',
      },
      {
        type: 'paragraph',
        text: 'In the fast-paced tapestry of life, managing stress is key to maintaining well-being. Within a personalised stress-reduction programme, you are guided in creating a toolkit for stress resilience. Through mindfulness practices, time management techniques, and tailored strategies, stress is alleviated and a balanced, peaceful life is promoted.',
      },
      {
        type: 'heading',
        text: 'Improving Financial Well-being',
      },
      {
        type: 'paragraph',
        text: 'Financial health is a crucial aspect of a balanced life. Together, we assess your current financial landscape, identify areas for improvement, and develop effective strategies for financial growth. By cultivating a healthy relationship with money and implementing sound financial practices, greater stability, security, and freedom to pursue your life goals can be achieved.',
      },
      {
        type: 'heading',
        text: 'Overall Progress & Fulfillment',
      },
      {
        type: 'paragraph',
        text: 'Life Mastery is about holistic progress. Through coaching sessions, you experience a comprehensive approach that considers all aspects of your life — aligning actions with values, fostering a growth mindset, and cultivating resilience to overcome challenges. Together, the way is paved for continuous improvement, empowerment, and the attainment of a life filled with joy and purpose.',
      },
      {
        type: 'notice',
        text: 'Coaching supports personal growth and goal achievement. It is not a substitute for medical or psychiatric care, and no specific outcome is guaranteed.',
      },
    ],
  },

  'past-life-regression': {
    hero: {
      eyebrow: 'Past Life Regression Therapy',
      title: 'Journey across time — explore the depths of self-understanding.',
      description: 'A contemplative, exploratory therapy that offers a unique gateway into the hidden narratives and patterns that shape the present.',
      image: '/images/nature/waterfall-stream.jpg',
      alt: 'A waterfall surrounded by lush green mountains',
    },
    body: [
      {
        type: 'paragraph',
        text: `Embarking on the journey of self-discovery is a profound and transformative endeavor, and Past Life Regression Therapy serves as a unique gateway to explore the depths of our being. This therapeutic approach is designed for those seeking to understand and reflect upon present-day challenges that may be connected to experiences and patterns beyond ordinary memory. By gently exploring the recesses of the subconscious mind, it unveils the hidden narratives, unresolved emotions and persistent patterns that may influence current emotional, physical, or relationship experiences.`,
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
        text: 'Past Life Regression allows us to see beyond the confusion and illusions of this life and bring about a healing of the past that resonates into our present. Present-day experiences can sometimes carry the echo of older wounds: panic attacks, emotional outbursts, blocked feelings, numbness, unexplained physical pain, phobias, obsessions, nightmares or recurring relationship problems. These may be brought to conscious awareness by anxiety, anger, depression and recurring patterns — and regression offers a space to explore them with support and context.',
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
      title: 'You can\'t change what you can\'t see.',
      description: 'A compassionate, step-by-step program to recognise, recover from and move beyond narcissistic relationships — healing with strength, clarity and self-love.',
      image: '/images/nature/ocean-horizon.jpg',
      alt: 'A calm, cinematic ocean horizon at golden hour',
    },
    body: [
      {
        type: 'paragraph',
        text: `Up until the age of seven, children are described as being in theta brainwave states — a state in which what you observed consistently over time in your childhood becomes your default way of viewing yourself and the world. Your blueprints for relationships, careers, self-worth, financial wealth, and even physical health were created in childhood, and that is not your fault. Unless you awaken and learn to reprogram your subconscious mind, your life can continue to unfold as a mirror of your painful past. The good news is that, with the Breakthrough Program, extensive therapy and transformative techniques, you can profoundly transform your subconscious mind and liberate yourself from toxic generational patterns of the past.`,
      },
      {
        type: 'notice',
        text: 'The theta-state description is presented as a perspective within this modality, not as scientifically established fact. Recovery is a personal journey, outcomes vary, and no specific technique guarantees healing. If you are in an abusive situation, please prioritise your safety.',
      },
      {
        type: 'paragraph',
        text: 'We are smart men and women who make poor choices again and again, unaware that our subconscious mind is stuck in survival strategies we relied on as children. Personal growth and development is as much a conscious journey as it is a spiritual one. Shanthi can access the wounded parts of you and guide you towards allowing light and love to enter where you need to be healed the most. The transformational tools offered help you level up in every area of your life. When you develop confidence in your talents, your mind, and your decision-making process, you become a magnet for authentic love and fulfilling careers — and a healthy role model for your children.',
      },
      {
        type: 'heading',
        text: 'It\'s Not You — It\'s Your Programming',
      },
      {
        type: 'paragraph',
        text: 'Childhood emotional neglect leaves us with trust issues. As adults, we never ask for help and believe we must tackle life\'s hardships completely on our own. Feeling ignored has caused us to repress our needs, minimise our pain, and accept whatever crumbs fall into our lap. We have trouble finding our purpose in life, and our thinking can feel disorganised. No one taught us how to process or regulate our emotions, and as a result we may be prone to food, chemical, and relationship addiction. In the throes of addiction, we can run from our invisible scars. We are haunted by shame, and blame ourselves for things we are not responsible for. Our sense of worth is tied to the approval of others, which leaves us sensitive to the slightest criticism. We never feel good enough, and self-neglect becomes a pattern. Our scars are invisible, even to us — which can leave us locked within subconscious loops of self-sabotaging habitual thinking and behaviours, such as codependency.',
      },
      {
        type: 'heading',
        text: 'Understanding Narcissistic Abuse',
      },
      {
        type: 'paragraph',
        text: 'Narcissism is a personality trait characterised by excessive self-importance and a constant need for admiration. Narcissists often lack empathy, and their actions can have profound effects on the people around them. People who fall prey to narcissistic behaviour often find themselves entangled in a web of manipulation, emotional abuse, and a distorted sense of self-worth. One of the most evident impacts is a lack of self-esteem: narcissists thrive on diminishing others to elevate themselves, leaving their victims questioning their value and competence.',
      },
      {
        type: 'paragraph',
        text: 'Relationships bear the brunt of narcissistic influence, with victims often experiencing difficulties forming and maintaining healthy connections. Emotional well-being is also significantly impacted — anxiety, depression, and heightened stress levels are common responses to the constant emotional turmoil inflicted. The gaslighting and manipulation techniques used by narcissists can leave victims questioning their reality, leading to confusion and emotional distress. Leaving a narcissistic relationship often involves a process of healing and rebuilding: therapy to address the emotional scars, restoring a sense of self-worth, and reclaiming control over one\'s life. Breaking free requires a combination of self-awareness, support from others, and a commitment to healing.',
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
        text: 'Narcissists do that because they are mentally ill — it is part of the illness. They don\'t truly refuse your love; it reminds them of the trauma from their childhood, and they believe that if they believed you and loved you back, they would be hurt just as badly as when they were kids. Instead, they do everything they can to first push you away, and second to destroy you. Victims often fall for narcissists because of their deceptive words — "I love you", "I\'m sorry", "I\'ll never do it again" — none of which are meant. In more severe cases, therapists may advise those still living with a narcissist to distance themselves and establish no contact. The first step toward breaking free from this cycle is awareness: reading extensively on the subject can provide valuable insights. It won\'t take the hurt away, but it helps to know that it wasn\'t you, and that you are not alone. Awareness alone cannot heal you — seeking further knowledge and taking actionable steps are essential for survivors to move forward, heal, and become the best version of themselves.',
      },
      {
        type: 'heading',
        text: 'Why don\'t victims of narcissistic abuse leave as the abuse increases?',
      },
      {
        type: 'paragraph',
        text: 'If abuse were obvious from the start, leaving would be straightforward. Instead, abuse typically escalates gradually: the relationship begins with compliments, gifts and attention that make leaving feel unthinkable. Over years, the pattern shifts — confusion, neglect, anger, insults — while the victim stays, because the person they knew still seems present, and each escalation is explained away as a phase. By the time the truth becomes clear, lives are enmeshed: there are children, homes, and shared histories to untangle. Leaving an abusive relationship is like cutting your leg off to save your life — it is not as simple as walking out the door. First, the abuse must be identified. That task is daunting and exhausting on every level, and no one walks into an abusive relationship willingly.',
      },
      {
        type: 'heading',
        text: 'Why are narcissists secretive, and why do they lie unnecessarily — even about irrelevant things?',
      },
      {
        type: 'paragraph',
        text: 'Narcissists are very secretive because deep inside they are defensive and lack integrity. They tend to be combative and not honest, not only with others but also with themselves. They are often described as "glib" — shallow, insincere, and overly simple in their thoughts and communication — which makes truthfulness difficult. They lie to protect their fragile ego from criticism and to shift blame, avoiding responsibility for their actions. Narcissists are skilled at manipulation, always on the lookout for their next target. Victims often experience excessive admiration ("love bombing") before becoming entangled, typically with co-dependents who are unaware of the lies being used to trap them.',
      },
      {
        type: 'notice',
        text: 'Nothing on this page implies that you are responsible for the abuse you experienced, and no therapeutic outcome is guaranteed. If you are in immediate danger, please contact your local emergency or domestic violence support services.',
      },
    ],
  },

  'hypnotherapy': {
    hero: {
      eyebrow: 'Hypnotherapy',
      title: 'Deep calm, from which change can grow.',
      description: 'A focused, trance-like state of deep relaxation used supportively to access inner resources — offered as part of Shanthi\'s integrated therapeutic toolkit.',
      image: '/images/nature/forest-light.jpg',
      alt: 'Sunlight filtering through a dense green forest',
    },
    body: [
      {
        type: 'paragraph',
        text: `Hypnotherapy is offered by Shanthi as part of her therapeutic toolkit. Through guided relaxation and focused attention, hypnotherapy creates a natural state of deep calm in which the mind becomes more receptive to constructive suggestion, inner resources and new perspectives. It is used supportively alongside her other approaches — never as a replacement for medical care.`,
      },
      {
        type: 'notice',
        text: 'Hypnotherapy is a complementary, supportive practice and not a substitute for medical or psychiatric treatment. Hypnosis is not sleep — you remain aware and in control throughout a session. It is not suitable for everyone, and suitability is assessed individually. No clinical claims or certifications are implied beyond what has been verified with Shanthi.',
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
          'Supportive Change: reinforcing the goals you bring to therapy — new coping patterns, calmer responses and a stronger sense of self.',
          'Integrated Care: used thoughtfully alongside coaching, regression therapy and evidence-informed approaches, tailored to what you need.',
        ],
      },
      {
        type: 'heading',
        text: 'Suitability & Care',
      },
      {
        type: 'paragraph',
        text: 'Hypnotherapy is offered as part of a broader therapeutic plan and is not used in isolation for serious mental-health conditions. Suitability is assessed individually during your discovery call and sessions, and any concerns about medical or psychiatric symptoms are always directed to qualified medical care. Hypnotherapy can be combined with other approaches in Shanthi\'s toolkit — such as REBT, ACT, trauma-informed care and regression therapy — depending on your needs.',
      },
    ],
  },
}
