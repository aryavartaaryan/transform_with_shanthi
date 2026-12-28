import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Close, ArrowRight } from './icons'
import { siteConfig } from '../config/site'

// Primary center links for the floating pill (tablet + laptop).
// Home is represented by the brand wordmark; Contact sits in the right pill CTA.
const navLinks = siteConfig.navigation.filter(
  (item) => item.path !== '/' && item.path !== '/contact',
)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      window.addEventListener('keydown', onKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const isContactActive = location.pathname === '/contact'

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3.5 transition-transform duration-300 ease-smooth md:px-6 md:pt-4 lg:px-8 lg:pt-5 ${
          scrolled ? 'md:translate-y-[-2px]' : 'translate-y-0'
        }`}
      >
        <div className="pointer-events-auto relative mx-auto max-w-[1060px]">
          {/* Offset accent backing layer — signature curved bottom-right terracotta rim */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full bg-[#B56852] transition-transform duration-300 ease-smooth ${
              scrolled
                ? 'translate-x-[2px] translate-y-[4px]'
                : 'translate-x-[3px] translate-y-[5px]'
            }`}
          />

          {/* Main floating pill bar */}
          <nav
            aria-label="Primary"
            className={`relative flex items-center justify-between gap-4 rounded-full border border-beige/80 py-[7px] pl-5 pr-[7px] backdrop-blur-md transition-[background-color,box-shadow] duration-300 ease-smooth md:gap-5 md:py-[9px] md:pl-7 md:pr-[9px] lg:gap-8 lg:py-[10px] lg:pl-10 lg:pr-[10px] ${
              scrolled
                ? 'bg-ivory/[0.98] shadow-[0_18px_40px_-14px_rgba(28,43,36,0.34)]'
                : 'bg-ivory/[0.96] shadow-[0_14px_34px_-16px_rgba(38,59,50,0.26)]'
            }`}
          >
            {/* Zone 1: Brand wordmark */}
            <Link
              to="/"
              aria-label={`${siteConfig.brand.name} — home`}
              className="whitespace-nowrap shrink-0 rounded-full py-1 font-display text-[1.45rem] font-semibold italic leading-none tracking-[-0.015em] text-forest-deep transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:text-[1.28rem] lg:text-[1.58rem] xl:text-[1.75rem]"
            >
              {siteConfig.brand.name}
            </Link>

            {/* Zone 2 & 3: Navigation links + divider + Contact CTA (tablet & laptop) */}
            <div className="hidden items-center md:flex md:gap-2.5 lg:gap-5 xl:gap-7">
              <ul className="flex items-center md:gap-3 lg:gap-6 xl:gap-9">
                {navLinks.map((item) => (
                  <li key={item.path} className="shrink-0">
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `relative inline-flex items-center py-2 font-sans text-[10px] font-normal uppercase leading-none tracking-[0.11em] whitespace-nowrap shrink-0 transition-colors duration-300 ease-out after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:rounded-full after:bg-[#B56852]/55 after:origin-center after:transition-transform after:duration-300 after:ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:text-[0.75rem] lg:tracking-[0.15em] xl:text-[0.8125rem] xl:tracking-[0.18em] ${
                          isActive
                            ? 'text-forest-deep after:scale-x-100'
                            : 'text-espresso/60 hover:text-forest-deep after:scale-x-0 hover:after:scale-x-100'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              {/* Vertical hairline divider */}
              <span
                aria-hidden="true"
                className="h-5 w-px shrink-0 bg-beige/90"
              />

              {/* Primary CTA button — concentric nested pill radius */}
              <Link
                to="/contact"
                aria-current={isContactActive ? 'page' : undefined}
                className={`inline-flex h-[38px] shrink-0 items-center justify-center rounded-full px-3.5 font-sans text-[10px] font-bold uppercase leading-none tracking-[0.13em] text-ivory whitespace-nowrap shadow-[0_2px_12px_-2px_rgba(26,26,26,0.25)] transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:h-[44px] lg:px-5 lg:text-[0.75rem] lg:tracking-[0.16em] xl:h-[46px] xl:px-6 xl:text-[0.8125rem] xl:tracking-[0.18em] ${
                  isContactActive
                    ? 'bg-[#B56852] hover:bg-[#B56852]/90'
                    : 'bg-forest-deep hover:bg-[#B56852] active:scale-[0.98]'
                }`}
              >
                Contact
              </Link>
            </div>

            {/* Mobile toggle button (below md / < 768px) */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-forest-deep text-ivory transition-colors duration-200 hover:bg-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:hidden"
            >
              {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile editorial full-screen navigation drawer (< 768px) */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] md:hidden transition-all duration-300 ease-smooth ${
          open ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col bg-forest-deep/[0.98] px-6 pb-10 pt-5 backdrop-blur-md">
          {/* Aligned top bar inside drawer */}
          <div className="flex items-center justify-between border-b border-champagne/20 pb-5">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="font-display text-[1.6rem] font-semibold italic leading-none tracking-[-0.015em] text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
            >
              {siteConfig.brand.name}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors duration-200 hover:bg-ivory/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
            >
              <Close className="h-5 w-5" />
            </button>
          </div>

          {/* Primary links */}
          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center py-6">
            <ul className="divide-y divide-champagne/15">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 font-display text-[1.95rem] leading-tight transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne ${
                        isActive ? 'text-champagne italic' : 'text-ivory hover:text-champagne'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Bottom primary action */}
          <div className="pt-4">
            <Link
              to="/book-call"
              onClick={() => setOpen(false)}
              className="btn-light w-full"
            >
              {siteConfig.booking.discoveryCallLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-4 text-center font-sans text-xs tracking-wide-2 text-champagne/80">
              A free 30-minute clarity call
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
