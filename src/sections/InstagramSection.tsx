import Reveal from '../components/Reveal'
import { Instagram, ArrowRight } from '../components/icons'
import { siteConfig } from '../config/site'
import { images } from '../config/images'

export default function InstagramSection() {
  const { instagram } = siteConfig.social

  return (
    <section id="instagram" className="bg-sand py-24 sm:py-32">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Follow the Journey</span>
          <h2 className="heading-lg mt-5 text-4xl text-balance sm:text-5xl">
            A daily dose of peace, beauty and growth.
          </h2>
          <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-espresso/75">
            Follow Shanthi on Instagram for gentle reminders, reflective thoughts and moments of
            natural beauty — a calm presence in the middle of your day.
          </p>
        </Reveal>

        {/* Curated grid — profile CTA. No live feed credentials are configured,
            so no posts are fabricated; this presents an elegant destination link. */}
        <Reveal delay={0.1} className="mt-16">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {[
              images.home.aboutSplit,
              images.services.lifeMasteryAlt,
              images.home.selfDiscovery,
              images.services.pastLifeAlt,
              images.home.journal,
              images.services.hypnotherapyAlt,
              images.about.timeline,
              images.home.discoveryCall,
            ].map((src, i) => (
              <div
                key={i}
                className="group relative aspect-square overflow-hidden rounded-2xl bg-beige/40"
              >
                <img
                  src={src}
                  alt="A moment of natural beauty from Shanthi's Instagram"
                  className="h-full w-full object-cover transition-transform duration-[1.3s] ease-smooth group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-forest/0 opacity-0 transition-all duration-500 group-hover:bg-forest/40 group-hover:opacity-100">
                  <Instagram className="h-8 w-8 text-ivory" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-gold/60 px-9 py-5 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest transition-all duration-500 hover:bg-forest hover:text-ivory"
            >
              <Instagram className="h-5 w-5" />
              Follow {instagram.handle}
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <p className="mt-4 font-sans text-xs text-espresso/55">
              {instagram.feedEnabled
                ? 'Curated posts shown with permission.'
                : 'A live feed can be enabled with approved post media — currently showing the profile destination.'}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
