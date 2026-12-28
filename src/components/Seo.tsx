import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { siteConfig } from '../config/site'

interface SeoMeta {
  title: string
  description: string
}

const meta: Record<string, SeoMeta> = {
  '/': {
    title: `${siteConfig.brand.name} — Find Your Way Back to Yourself`,
    description: siteConfig.brand.description,
  },
  '/about': {
    title: `About ${siteConfig.brand.name} — IT Professional Turned Therapist & Coach`,
    description:
      'Discover the personal journey of Shanthi Akula, from a six-year IT career to therapy and life mastery coaching — a story of healing, resilience and transformation.',
  },
  '/services': {
    title: `Services & Programmes — ${siteConfig.brand.name}`,
    description:
      'Hypnotherapy, past life regression therapy, narcissistic abuse recovery, life mastery coaching, inner child healing, pattern breakthroughs and certification programmes by Shanthi Akula.',
  },
  '/services/hypnotherapy': {
    title: 'Hypnotherapy — Deep Subconscious Healing',
    description:
      'Guiding individuals into a deeper state of trance to access the subconscious mind, identify root causes and support emotional well-being and positive behavioural changes.',
  },
  '/services/past-life-regression': {
    title: 'Past Life Regression Therapy — Exploratory Self-Understanding',
    description:
      'Going back in time to explore recurring patterns, unexplained emotions and deep-rooted experiences for insight and future life progression.',
  },
  '/services/narcissistic-abuse-recovery': {
    title: 'Breakthrough from Narcissistic Abuse — 6-Step Recovery Framework',
    description:
      'A 6-step framework to help you recover, move on, heal and date smart after narcissistic relationships so you can rebuild confidence and attract conscious love.',
  },
  '/services/life-mastery-coaching': {
    title: 'Life Mastery Coaching — Purpose, Goals & Fulfillment',
    description:
      'Finding purpose, achieving goals, managing relationships and improving financial well-being for overall progress and lasting fulfilment.',
  },
  '/services/inner-child-healing': {
    title: 'Inner Child Healing — Reconnect & Heal From Within',
    description:
      'Guided inner child work, subconscious techniques and emotional healing practices to reconnect with your younger self and nurture unmet needs.',
  },
  '/services/life-relationship-patterns': {
    title: 'Breakthrough from Life & Relationship Patterns',
    description:
      'Bring hidden subconscious beliefs, emotional triggers and past experiences to the surface to break unhealthy cycles and transform repeating patterns.',
  },
  '/services/certification-programmes': {
    title: 'Become a Certified Life Coach or Inner Child Healer',
    description:
      'Explore professional certification programmes by Shanthi Akula — Certified Life Coach and Certified Inner Child Healer. Learn. Transform. Empower Others.',
  },
  '/approach': {
    title: `My Approach — ${siteConfig.brand.name}`,
    description:
      'REBT, psychodynamic therapy, ACT and trauma-informed care — recognised therapeutic approaches blended with care, tailored to each person.',
  },
  '/testimonials': {
    title: `Client Experiences — ${siteConfig.brand.name}`,
    description:
      'Authentic reflections from clients of Shanthi Akula — healing, empowerment and the journey back to self.',
  },
  '/qa': {
    title: `Q & A — ${siteConfig.brand.name}`,
    description:
      'Answers to common questions about clarity calls, hypnotherapy, past life regression, inner child healing, narcissistic abuse recovery and certification programmes.',
  },
  '/journal': {
    title: `Journal & Insights — ${siteConfig.brand.name}`,
    description:
      'Field notes, therapeutic reflections and gentle guidance to accompany your journey of self-discovery.',
  },
  '/contact': {
    title: `Contact — ${siteConfig.brand.name}`,
    description:
      'Reach Shanthi Akula with an enquiry, or book your free 30-minute clarity call. A door is always open.',
  },
  '/book-call': {
    title: `Contact Us & Book a Discovery Call — ${siteConfig.brand.name}`,
    description:
      'Share your details and pick a convenient date and time slot for your free 30-minute clarity call with Shanthi Akula.',
  },
  '/privacy': {
    title: `Privacy Policy — ${siteConfig.brand.name}`,
    description:
      'How Shanthi Akula collects, uses, maintains and discloses user information, and your privacy rights and choices.',
  },
  '/terms': {
    title: `Terms of Use — ${siteConfig.brand.name}`,
    description:
      'The terms and conditions governing use of the Shanthi Akula website, content, forums and services.',
  },
  '/refund': {
    title: `Refund Policy — ${siteConfig.brand.name}`,
    description:
      'Refund terms for digital products purchased through the Shanthi Akula platform.',
  },
}

/** Sets page-specific document title and meta description on route change. */
export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const match =
      Object.keys(meta)
        .filter((key) => pathname === key || (key !== '/' && pathname.startsWith(key)))
        .sort((a, b) => b.length - a.length)[0] || '/'
    const { title, description } = meta[match]

    document.title = title

    let descriptionTag = document.querySelector('meta[name="description"]')
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta')
      descriptionTag.setAttribute('name', 'description')
      document.head.appendChild(descriptionTag)
    }
    descriptionTag.setAttribute('content', description)

    // Canonical
    let canonicalTag = document.querySelector('link[rel="canonical"]')
    if (!canonicalTag) {
      canonicalTag = document.createElement('link')
      canonicalTag.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalTag)
    }
    canonicalTag.setAttribute(
      'href',
      pathname === '/' ? siteConfig.brand.canonicalUrl : `${siteConfig.brand.canonicalUrl}${pathname}`,
    )
  }, [pathname])

  return null
}
