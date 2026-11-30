import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Close, ArrowRight } from './icons'
import { siteConfig } from '../config/site'

const wordmark = siteConfig.brand.wordmark

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // On the homepage, the nav is transparent over the hero and becomes solid on scroll.
  // On inner pages, it is always solid.
  const isHome = location.pathname === '/'
  const solid = !isHome || scrolled || open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-smooth ${
        solid
          ? 'bg-ivory/95 backdrop-blur-md shadow-[0_10px_40px_-20px_rgba(38,59,50,0.35)]'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="container-luxe flex h-[var(--header-h)] items-center justify-between"
        aria-label="Primary"
      >
        {/* Wordmark */}
        <Link
          to="/"
          className={`group flex flex-col leading-none transition-colors duration-500 ${
            solid ? 'text-forest' : 'text-ivory'
          }`}
          aria-label={`${siteConfig.brand.name} — home`}
        >
          <span className="font-display text-2xl font-semibold tracking-wide-3 sm:text-3xl">
            {wordmark}
          </span>
          <span
            className={`mt-1.5 h-px w-0 transition-all duration-700 ease-smooth group-hover:w-16 ${
              solid ? 'bg-gold' : 'bg-champagne'
            }`}
          />
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-10 lg:flex">
          {siteConfig.navigation.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `link-underline text-[0.8rem] ${
                    solid ? (isActive ? 'text-gold' : 'text-espresso') : 'text-ivory'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href={siteConfig.booking.discoveryCallUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-wide-2 transition-all duration-500 ${
              solid
                ? 'bg-forest text-ivory hover:bg-forest-deep hover:shadow-lg'
                : 'bg-ivory/15 text-ivory backdrop-blur-sm ring-1 ring-ivory/30 hover:bg-ivory hover:text-forest'
            }`}
          >
            Book a Discovery Call
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className={`flex h-10 w-10 items-center justify-center rounded-full lg:hidden transition-colors duration-500 ${
            solid ? 'text-forest' : 'text-ivory'
          }`}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 top-0 z-50 lg:hidden transition-all duration-700 ease-smooth ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-forest-deep/98 backdrop-blur-md">
          <div className="flex h-full flex-col px-8 pt-28 pb-10">
            <ul className="flex flex-1 flex-col items-center justify-center gap-2">
              {siteConfig.navigation.map((item, i) => (
                <li key={item.path} className="w-full">
                  <Link
                    to={item.path}
                    className="block border-b border-champagne/20 py-5 text-center font-display text-3xl text-ivory"
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <span className="block transition-all duration-500 hover:text-champagne">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={siteConfig.booking.discoveryCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light w-full"
            >
              Book a Discovery Call
              <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-6 text-center font-sans text-xs tracking-wide-2 text-champagne/80">
              A free 30-minute clarity call
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
