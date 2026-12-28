import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site'
import { Instagram, LinkedIn, WhatsApp, Mail, ArrowRight, Leaf } from './icons'
import { images } from '../config/images'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-forest text-ivory">
      {/* Top impression — nature texture band */}
      <div className="overflow-hidden">
        <img
          src={images.home.approach}
          alt=""
          aria-hidden="true"
          className="h-40 w-full object-cover opacity-20"
          loading="lazy"
        />
      </div>

      <div className="container-luxe pb-14">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex flex-col">
              <span className="font-display text-3xl font-semibold tracking-wide-3">
                {siteConfig.brand.wordmark}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-pretty font-sans text-sm leading-relaxed text-ivory/70">
              {siteConfig.footer.tagline}
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={siteConfig.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-all duration-300 hover:border-ivory hover:bg-champagne hover:text-forest"
              >
                <Instagram className="h-5 w-5" />
              </a>
              {siteConfig.social.linkedin.url && (
                <a
                  href={siteConfig.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-all duration-300 hover:border-ivory hover:bg-champagne hover:text-forest"
                >
                  <LinkedIn className="h-5 w-5" />
                </a>
              )}
              {siteConfig.contact.whatsappUrl && (
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-all duration-300 hover:border-ivory hover:bg-champagne hover:text-forest"
                >
                  <WhatsApp className="h-5 w-5" />
                </a>
              )}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-all duration-300 hover:border-ivory hover:bg-champagne hover:text-forest"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wide-3 text-champagne">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="font-sans text-sm text-ivory/75 transition-colors duration-300 hover:text-champagne"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wide-3 text-champagne">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/services/hypnotherapy"
                  className="font-sans text-sm text-ivory/75 transition-colors duration-300 hover:text-champagne"
                >
                  Hypnotherapy
                </Link>
              </li>
              <li>
                <Link
                  to="/services/past-life-regression"
                  className="font-sans text-sm text-ivory/75 transition-colors duration-300 hover:text-champagne"
                >
                  Past Life Regression Therapy
                </Link>
              </li>
              <li>
                <Link
                  to="/services/narcissistic-abuse-recovery"
                  className="font-sans text-sm text-ivory/75 transition-colors duration-300 hover:text-champagne"
                >
                  Breakthrough from Narcissistic Abuse
                </Link>
              </li>
              <li>
                <Link
                  to="/services/life-mastery-coaching"
                  className="font-sans text-sm text-ivory/75 transition-colors duration-300 hover:text-champagne"
                >
                  Life Mastery Coaching
                </Link>
              </li>
              <li>
                <Link
                  to="/services/inner-child-healing"
                  className="font-sans text-sm text-ivory/75 transition-colors duration-300 hover:text-champagne"
                >
                  Inner Child Healing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/life-relationship-patterns"
                  className="font-sans text-sm text-ivory/75 transition-colors duration-300 hover:text-champagne"
                >
                  Breakthrough from Life &amp; Relationship Patterns
                </Link>
              </li>
              <li>
                <Link
                  to="/services/certification-programmes"
                  className="font-sans text-sm text-ivory/75 transition-colors duration-300 hover:text-champagne"
                >
                  Become a Life Coach or an Inner Child Healer
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wide-3 text-champagne">
              Begin Your Journey
            </h3>
            <p className="mt-5 font-sans text-sm text-ivory/75">
              Book a free 30-minute clarity call and take the first step back to yourself.
            </p>
            <a
              href={siteConfig.booking.discoveryCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-champagne px-7 py-3.5 font-sans text-sm font-semibold uppercase tracking-wide-2 text-forest transition-all duration-500 hover:bg-ivory"
            >
              <Leaf className="h-4 w-4" />
              Book a Discovery Call
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-champagne/20 pt-7 sm:flex-row">
          <p className="font-sans text-xs text-ivory/60">
            © {year} {siteConfig.brand.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              to={siteConfig.legal.privacy}
              className="font-sans text-xs text-ivory/60 transition-colors hover:text-champagne"
            >
              Privacy Policy
            </Link>
            <Link
              to={siteConfig.legal.terms}
              className="font-sans text-xs text-ivory/60 transition-colors hover:text-champagne"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              to={siteConfig.legal.refund}
              className="font-sans text-xs text-ivory/60 transition-colors hover:text-champagne"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
