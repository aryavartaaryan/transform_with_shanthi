import Reveal from '../components/Reveal'
import CTAButton from '../components/CTAButton'
import { images } from '../config/images'
import { siteConfig } from '../config/site'

export default function BrandIntroSection() {
  return (
    <section id="introduction" className="relative bg-ivory py-24 sm:py-32">
      <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Portrait side */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-beige to-champagne/30 blur-xl" />
            <div className="relative overflow-hidden rounded-[2.5rem]">
              <img
                src={images.home.meetShanthi}
                alt="Shanthi Akula, posing naturally in a peaceful natural setting"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden max-w-[260px] rounded-2xl border border-[#f1ede3]/30 bg-[#123d35]/[0.70] px-7 py-5 shadow-[0_18px_44px_-12px_rgba(6,22,18,0.45)] backdrop-blur-xl sm:block">
              <p className="font-display text-2xl leading-none text-[#fffdf9]">Seven years</p>
              <p className="mt-2 font-sans text-[0.65rem] uppercase leading-relaxed tracking-wide-3 text-[#e2b882]">
                From Regression Test Engineer to Regression Therapist
              </p>
            </div>
          </div>
        </Reveal>

        {/* Text side */}
        <Reveal delay={0.15} className="order-1 lg:order-2">
          <span className="eyebrow">Meet the Heart Behind the Work</span>
          <h2 className="heading-lg mt-5 text-4xl text-balance sm:text-5xl">
            A joyful being, a seeker of truth — here to walk with you through your darkest seasons and into your brightest growth.
          </h2>
          <p className="mt-5 font-display text-2xl italic leading-snug text-[#B56852] sm:text-[1.75rem]">
            From Regression Test Engineer to Regression Therapist.
          </p>
          <div className="divider-leaf mt-7" />
          <p className="mt-7 max-w-xl text-pretty font-sans text-base leading-relaxed text-espresso/75 sm:text-lg">
            {siteConfig.brand.description} Shanthi is a therapist, hypnotherapist, past life regression
            therapist, life mastery coach and narcissistic abuse recovery expert who believes that
            healing is not about erasing pain — it is about transforming it into strength, purpose and
            a deeper relationship with yourself.
          </p>
          <p className="mt-5 max-w-xl text-pretty font-sans text-base leading-relaxed text-espresso/75 sm:text-lg">
            Her approach is warm, honest and deeply personal — shaped by her own journey from
            working as a Regression Test Engineer for seven years to the work she was always meant
            to do.
          </p>
          <div className="mt-10">
            <CTAButton to="/about" variant="outline" label="About Shanthi" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
