/**
 * Centralized image asset configuration.
 *
 * All photography is locally bundled under /images (Unsplash License — free to use).
 * To replace any image, overwrite the matching file in /public/images — no code changes needed.
 *
 * Shanthi's genuine portraits live in /images/shanthi and are used ONLY as Shanthi's portrait.
 */

const nature = (name: string) => `/images/nature/${name}.jpg`
const portrait = (name: string) => `/images/shanthi/${name}.jpg`

export const images = {
  hero: {
    /** Himalayan sunrise peaks above clouds — homepage hero backdrop (from ananta repo) */
    landscape: nature('hero-himalaya'),
  },
  home: {
    aboutSplit: nature('forest-light'),
    transformation: nature('misty-valley'),
    selfDiscovery: nature('mountains-sunrise'),
    meetShanthi: portrait('portrait-2'),
    approach: nature('forest-canopy'),
    journal: nature('river-valley'),
    discoveryCall: nature('lake-sunrise'),
  },
  services: {
    lifeMastery: nature('forest-path'),
    lifeMasteryAlt: nature('flowers-meadow'),
    pastLife: nature('waterfall-stream'),
    pastLifeAlt: nature('misty-valley'),
    narcissisticAbuse: nature('ocean-horizon'),
    narcissisticAbuseAlt: nature('ocean-waves'),
    hypnotherapy: nature('forest-light'),
    hypnotherapyAlt: nature('forest-dense'),
    innerChild: nature('wildflower-meadow'),
    lifePatterns: nature('river-aerial'),
    certification: nature('alpine-lake'),
  },
  about: {
    portraitHero: portrait('portrait-1'),
    portraitJourney: portrait('portrait-3'),
    philosophy: nature('forest-dense'),
    timeline: nature('river-mountains'),
  },
  journal: {
    fallback: nature('forest-light'),
  },
  ui: {
    ogImage: nature('hero-mountains'),
  },
  portraits: {
    portrait1: portrait('portrait-1'),
    portrait2: portrait('portrait-2'),
    portrait3: portrait('portrait-3'),
  },
} as const

export type ImageConfig = typeof images
