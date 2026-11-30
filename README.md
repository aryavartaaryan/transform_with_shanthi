# Shanthi Akula — International Luxury Nature-Inspired Personal Brand Website

A complete redesign of the Shanthi Akula personal brand website. Built as a
cinematic, editorial, nature-inspired digital experience — premium, peaceful,
authentic and fully functional.

**Stack:** React 18 · TypeScript · Tailwind CSS · Framer Motion · React Router · Vite

---

## 1. Quick Start

```bash
cd shanthi-site
npm install        # install dependencies (already installed in workspace)
npm run dev        # start dev server → http://localhost:5173 (live preview)
npm run build      # type-check + production build → dist/
npm run preview    # preview the production build
```

No environment variables are required. The entire configuration (links,
booking, contact, social) lives in **`src/config/site.ts`**.

## 2. Project Structure

```
shanthi-site/
├── index.html                  # SEO meta, Open Graph, schema.org structured data
├── vite.config.ts
├── tailwind.config.js          # design tokens (palette, typography, animation)
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
│       ├── nature/             # 17 licensed landscape photos (Unsplash License)
│       └── shanthi/            # Shanthi's genuine portraits (3)
└── src/
    ├── main.tsx / App.tsx      # app shell + routing
    ├── index.css               # design system, component classes, motion
    ├── config/
    │   ├── site.ts             # ⭐ central config: links, booking, contact, social
    │   └── images.ts           # ⭐ central image asset configuration
    ├── data/                   # all content (services, approaches, testimonials,
    │   │                       #  journal, about, policies, long-form service text)
    │   └── ...
    ├── components/            # Navbar, Footer, Reveal, CTAButton, PageHero,
    │   │                      # SectionHeading, PolicyLayout, Seo, ScrollToTop, icons
    ├── sections/              # homepage sections (Hero → Instagram)
    └── pages/                 # Home, About, ServicesIndex, ServiceDetail,
                                 # MyApproach, Testimonials, Journal, JournalArticle,
                                 # Contact, PrivacyPolicy, TermsOfUse, RefundPolicy, NotFound
```

## 3. Pages / Routes

| Route | Page |
|---|---|
| `/` | Homepage (10 sections: Hero, Brand Intro, Transformation, Self-Discovery, Meet Shanthi, Approach, Testimonials, Journal, Discovery Call, Instagram) |
| `/about` | About Shanthi — story, philosophy, timeline, upcoming programs |
| `/services` | Services index |
| `/services/life-mastery-coaching` | Life Mastery Coaching (all preserved pillars) |
| `/services/past-life-regression` | Past Life Regression Therapy |
| `/services/narcissistic-abuse-recovery` | Breakthrough from Narcissistic Abuse |
| `/services/hypnotherapy` | Hypnotherapy |
| `/approach` | My Approach — REBT, Psychodynamic, ACT, Trauma-Informed Care |
| `/testimonials` | Client testimonials (verbatim) |
| `/journal` | Journal (graceful empty state — no articles fabricated) |
| `/journal/:slug` | Article detail (data-driven; works when articles are added) |
| `/contact` | Contact form with validation |
| `/privacy`, `/terms`, `/refund` | Preserved policy pages |

## 4. Integrations Status

| Integration | Status | Where |
|---|---|---|
| **Discovery call (Calendly)** | ✅ **Verified working** (HTTP 200). Links throughout the site to `https://calendly.com/shanthi-studio-discovery-call-with-life-coach-regression-therapist` | `src/config/site.ts → booking.discoveryCallUrl` |
| **Instagram** | ✅ Profile link retained (`@shanthi_akula_`). Live feed requires API credentials → elegant profile CTA used instead (no posts fabricated) | `src/config/site.ts → social.instagram` |
| **Email** | ✅ `adpsanthi.akula@gmail.com` | `src/config/site.ts → contact.email` |
| **WhatsApp** | ⚠️ **Not enabled — no verified number found during audit.** Add number to `contact.whatsappUrl` to enable | `src/config/site.ts → contact.whatsappUrl` |
| **LinkedIn** | ⚠️ **Not verified.** Add URL to `social.linkedin.url` to enable | `src/config/site.ts → social.linkedin` |
| **Contact form backend** | ⚠️ **No backend configured.** The form validates client-side and shows an honest "message prepared — email it manually" state. It never simulates a successful submission. Set `booking.status` and wire an endpoint to enable real submissions. | `src/pages/Contact.tsx` |

## 5. Images

### Temporary / licensed images (replaceable)
All 17 landscape photographs are **licensed from Unsplash** (Unsplash License —
free for commercial use) and bundled locally under `public/images/nature/` for
performance and offline reliability. They are chosen to match the required
themes (mountains at sunrise, misty valleys, rivers, forests, ocean, waterfalls,
lakes, paths, textures) — **one image per section, no repetition**.

To replace any image, overwrite the matching file in `public/images/nature/` —
no code changes needed (paths are centralized in `src/config/images.ts`).

### Shanthi's genuine photographs (client assets)
The three uploaded photographs are used **only** as Shanthi's portrait and are
never altered or misrepresented:
- `public/images/shanthi/portrait-1.jpg` — homepage hero portrait
- `public/images/shanthi/portrait-2.jpg` — Brand Intro / About
- `public/images/shanthi/portrait-3.jpg` — Meet Shanthi / journey

**Client assets still required / recommended:**
1. Additional professional portraits (hero, about, booking) for variety.
2. Approved Instagram post media, if a live/curated feed is desired.
3. Confirmation of the correct WhatsApp number (currently none verified).
4. Confirmation of LinkedIn profile (currently not verified).

## 6. Content Integrity & Flags (for approval)

All existing business information was preserved. The following were flagged
during the audit and handled with care — **please confirm before launch**:

1. **"Globally Accredited Therapist"** — accrediting body not specified. Presented as-is from the source; recommend confirming or softening.
2. **Theta brainwave / Eight-Cell Stage claims** — medically/scientifically unsubstantiated. Presented as the modality's perspective with disclaimers, not as established fact.
3. **Past-life case stories** — kept as *illustrative* examples with clear disclaimers; past-life memories are not presented as scientifically verified, and no cures/outcomes are guaranteed.
4. **"6-Step Proven-To-Work framework"** — carried over as a "step-by-step framework" with outcome disclaimers.
5. **Hypnotherapy** — dedicated page built strictly on verified facts; no invented protocols or certifications.
6. **Testimonials** — preserved verbatim; recommend a permission/privacy review before launch.
7. **Blog** — the existing blog was empty ("No Blogs Found"). The Journal renders a graceful empty state; **no articles were fabricated**. Add real articles to `src/data/journal.ts` and they appear automatically.

## 7. SEO & Performance

- Per-page SEO titles & meta descriptions (`src/components/Seo.tsx` + `index.html`)
- Open Graph + Twitter cards, canonical URLs, JSON-LD structured data
- Semantic HTML, descriptive alt text, clean URLs, `sitemap.xml`, `robots.txt`
- Locally bundled, optimized, lazy-loaded images; responsive type & layout
- Keyboard-navigable, focus-visible states, `prefers-reduced-motion` respected
- Production build: **✓ passes** (`tsc -b && vite build`) — 433 modules, ~135 kB gzipped JS

## 8. Production Build Status

- **TypeScript:** ✓ no errors (`tsc -b`)
- **Vite build:** ✓ success (`dist/` generated)
- **Dev server:** ✓ running on `0.0.0.0:5173` (live preview)
- **Routes:** ✓ all verified present
- **Images:** ✓ all serve 200

## 9. Design System

- **Palette:** Warm Ivory `#F8F6F0`, Soft Sand `#E9E1D5`, Warm Beige `#D8C9B5`,
  Muted Champagne `#C8AD83`, Antique Gold `#A68A5D`, Deep Forest Green `#263B32`,
  Moss Green `#66735B`, Deep Espresso `#39352F`, Charcoal `#292B28`
- **Type:** Cormorant Garamond (editorial display) + Manrope (UI/body)
- **Motion:** subtle scroll-reveal, slow cinematic hero zoom, graceful hover —
  all gated behind `prefers-reduced-motion`
