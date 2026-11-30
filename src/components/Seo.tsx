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
      'Life mastery coaching, hypnotherapy, past life regression therapy and narcissistic abuse recovery — explore the paths offered by Shanthi Akula.',
  },
  '/services/life-mastery-coaching': {
    title: 'Life Mastery Coaching — Purpose, Goals & Fulfillment',
    description:
      'Guidance in purpose discovery, goal achievement, vision board workshops, relationships, stress reduction and financial well-being for a life by design.',
  },
  '/services/past-life-regression': {
    title: 'Past Life Regression Therapy — Exploratory Self-Understanding',
    description:
      'A contemplative, exploratory therapeutic approach offering reflection on hidden narratives, generational patterns and the roots of present-day challenges.',
  },
  '/services/narcissistic-abuse-recovery': {
    title: 'Breakthrough from Narcissistic Abuse — Recovery & Rebuild',
    description:
      'A compassionate, step-by-step program to recognise, recover from and move beyond narcissistic relationships — healing with strength and clarity.',
  },
  '/services/hypnotherapy': {
    title: 'Hypnotherapy — Guided Relaxation for Supportive Change',
    description:
      'A focused state of deep relaxation used supportively within an integrated therapeutic toolkit.',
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
