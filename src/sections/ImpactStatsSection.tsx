import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import Reveal from '../components/Reveal'

interface NumericStat {
  value: number
  suffix?: string
  label: string
  icon: 'calendar' | 'globe' | 'heart' | 'compass'
}

const numericStats: NumericStat[] = [
  {
    value: 5,
    label: 'Years',
    icon: 'calendar',
  },
  {
    value: 4,
    suffix: '+',
    label: 'Countries',
    icon: 'globe',
  },
  {
    value: 2500,
    suffix: '+',
    label: 'Lives Transformed',
    icon: 'heart',
  },
  {
    value: 7,
    suffix: '+',
    label: 'Services',
    icon: 'compass',
  },
]

const highlights = [
  {
    title: 'Free Community Sessions',
    subtitle: 'Open, supportive spaces for healing and reflection',
    icon: 'community' as const,
  },
  {
    title: 'National & International Podcasts',
    subtitle: 'Featured conversations reaching audiences worldwide',
    icon: 'mic' as const,
  },
]

function StatIcon({
  type,
  className = 'h-5 w-5 text-[#B56852]/85 lg:h-6 lg:w-6',
}: {
  type: NumericStat['icon'] | 'community' | 'mic'
  className?: string
}) {
  switch (type) {
    case 'calendar':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
        </svg>
      )
    case 'globe':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      )
    case 'heart':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 'compass':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <circle cx="15" cy="11" r="2.5" />
          <path d="M7 9h3M7 13h2M13.5 13l-.5 5 2-1.2 2 1.2-.5-5" />
        </svg>
      )
    case 'community':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />
        </svg>
      )
    case 'mic':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8" />
        </svg>
      )
  }
}

function CountUp({
  target,
  duration = 1600,
  start,
}: {
  target: number
  duration?: number
  start: boolean
}) {
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(reduceMotion ? target : 0)

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(target)
      return
    }
    if (!start) return

    let frameId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * target))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [start, target, duration, reduceMotion])

  return <>{display.toLocaleString('en-US')}</>
}

export default function ImpactStatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      aria-label="Impact and Reach"
      className="relative bg-ivory pb-2 pt-7 md:pb-4 md:pt-14 lg:pb-6 lg:pt-20"
    >
      <div className="container-luxe" ref={sectionRef}>
        <Reveal>
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.25rem] bg-[#FFFDF9] shadow-[0_20px_56px_-26px_rgba(38,59,50,0.22)] ring-1 ring-beige/45 md:rounded-[1.75rem] lg:rounded-[2rem]">
            {/* Single sleek 4-column row across mobile, tablet, AND desktop */}
            <div className="grid grid-cols-4 divide-x divide-beige/40 md:divide-beige/45">
              {numericStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center justify-center px-1.5 py-4 text-center sm:px-3 sm:py-6 md:px-4 md:py-7 lg:px-6 lg:py-12"
                >
                  <StatIcon
                    type={stat.icon}
                    className="hidden h-5 w-5 text-[#B56852]/85 sm:block md:h-5 md:w-5 lg:h-6 lg:w-6"
                  />
                  <p className="font-display text-[1.4rem] font-medium leading-none tracking-tight text-forest-deep tabular-nums sm:mt-3 sm:text-[2.1rem] md:text-[2.45rem] lg:mt-4 lg:text-[3.1rem]">
                    <CountUp
                      target={stat.value}
                      duration={stat.value > 100 ? 1800 : 1200}
                      start={inView}
                    />
                    {stat.suffix && (
                      <span className="ml-0.5 text-[#B56852]">{stat.suffix}</span>
                    )}
                  </p>
                  <span className="mt-1.5 font-sans text-[8px] font-medium uppercase leading-tight tracking-[0.09em] text-espresso/60 sm:mt-2 sm:text-[9.5px] sm:tracking-[0.14em] md:text-[10.5px] md:tracking-[0.16em] lg:mt-3 lg:text-[11px] lg:tracking-[0.18em]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom row: ultra-slim editorial ticker strip on mobile; spacious 2-col row on tablet & desktop */}
            <div className="border-t border-beige/40 bg-ivory/50 md:border-beige/45 md:bg-ivory/45">
              {/* Mobile (< md): slim single-row editorial summary */}
              <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 py-2.5 text-center md:hidden">
                <span className="font-sans text-[10px] font-medium tracking-[0.04em] text-forest-deep/85">
                  Free Community Sessions
                </span>
                <span aria-hidden="true" className="text-[#B56852]/70">
                  ·
                </span>
                <span className="font-sans text-[10px] font-medium tracking-[0.04em] text-forest-deep/85">
                  National &amp; International Podcasts
                </span>
              </div>

              {/* Tablet & Desktop (md+): balanced 2-column highlight row */}
              <div className="hidden grid-cols-2 divide-x divide-beige/45 md:grid">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-center gap-3.5 px-6 py-5 text-left lg:gap-4 lg:px-8 lg:py-8"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B56852]/[0.08] lg:h-11 lg:w-11">
                      <StatIcon
                        type={item.icon}
                        className="h-[18px] w-[18px] text-[#B56852]/85 lg:h-5 lg:w-5"
                      />
                    </span>
                    <div>
                      <p className="font-display text-xl font-medium leading-tight text-forest-deep lg:text-2xl">
                        {item.title}
                      </p>
                      <p className="mt-0.5 hidden font-sans text-xs tracking-wide text-espresso/60 lg:block">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
