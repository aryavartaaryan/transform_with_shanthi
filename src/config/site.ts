/**
 * Central site configuration.
 * Edit this single file to update links, booking integration and contact details.
 */

export const siteConfig = {
  brand: {
    name: 'Shanthi Akula',
    wordmark: 'SHANTHI AKULA',
    tagline: 'Find Your Way Back to Yourself',
    description:
      'An invitation to explore your inner world, rediscover your strengths and create a more meaningful relationship with yourself and the life you choose to lead.',
    /** Canonical production URL — used for SEO canonicals and Open Graph */
    canonicalUrl: 'https://shanthiakula.graphy.com',
  },

  /** Discovery-call booking integration. VERIFIED working destination (HTTP 200 on 2026-11-30). */
  booking: {
    /** Calendly scheduling link used across the site for the free 30-minute clarity call. */
    discoveryCallUrl:
      'https://calendly.com/shanthi-studio-discovery-call-with-life-coach-regression-therapist',
    discoveryCallLabel: 'Book a Discovery Call',
    /**
     * Set to 'connected' once a backend booking API is wired up.
     * While 'manual', the site links to the Calendly destination above —
     * the form never pretends a submission succeeded.
     */
    status: 'manual' as 'manual' | 'connected',
  },

  contact: {
    email: 'adpsanthi.akula@gmail.com',
    /**
     * WhatsApp link — intentionally left empty.
     * NOTE: No verified WhatsApp number was found during the audit.
     * Add the verified number here (e.g. 'https://wa.me/91XXXXXXXXXXX') to enable the button.
     */
    whatsappUrl: '',
  },

  social: {
    instagram: {
      url: 'https://www.instagram.com/shanthi_akula_/',
      handle: '@shanthi_akula_',
      /**
       * A live Instagram feed requires API credentials.
       * Set 'feedEnabled: true' and supply approved post media to display curated posts.
       * Until then the section presents an elegant profile CTA — no fabricated posts.
       */
      feedEnabled: false,
    },
    /** LinkedIn — not verified during the audit. Add the URL when confirmed. */
    linkedin: {
      url: '',
      handle: '',
    },
  },

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'My Approach', path: '/approach' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Q & A', path: '/qa' },
    { label: 'Contact', path: '/contact' },
  ],

  legal: {
    privacy: '/privacy',
    terms: '/terms',
    refund: '/refund',
  },

  footer: {
    tagline:
      'A safe, compassionate space for healing, empowerment and meaningful personal growth — guided by nature, rooted in evidence and led with care.',
  },
}

export type SiteConfig = typeof siteConfig
