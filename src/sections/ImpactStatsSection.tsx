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

function StatIcon({ type }: { type: NumericStat['icon'] | 'community' | 'mic' }) {
  const cls = 'h-6 w-6 text-[#B56852]/85'
  switch (type) {
    case 'calendar':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
        </svg>
      )
    case 'globe':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      )
    case 'heart':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 'compass':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <circle cx="15" cy="11" r="2.5" />
          <path d="M7 9h3M7 13h2M13.5 13l-.5 5 2-1.2 2 1.2-.5-5" />
        </svg>
      )
    case 'community':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />
        </svg>
      )
    case 'mic':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
      // Smooth cubic ease-out so the final numbers settle gracefully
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
      className="relative bg-ivory pb-4 pt-14 sm:pb-6 sm:pt-20"
    >
      <div className="container-luxe" ref={sectionRef}>
        <Reveal>
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#FFFDF9] shadow-[0_24px_70px_-30px_rgba(38,59,50,0.2)] ring-1 ring-beige/45">
            {/* Top row: 4 animated counting metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-beige/45">
              {numericStats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center justify-center px-6 py-10 text-center sm:py-12 ${
                    i % 2 === 1 ? 'border-l border-beige/40 lg:border-l-0' : ''
                  } ${i >= 2 ? 'border-t border-beige/40 lg:border-t-0' : ''}`}
                >
                  <StatIcon type={stat.icon} />
                  <p className="mt-4 font-display text-4xl font-medium leading-none tracking-tight text-forest-deep tabular-nums sm:text-[3.1rem]">
                    <CountUp
                      target={stat.value}
                      duration={stat.value > 100 ? 1800 : 1200}
                      start={inView}
                    />
                    {stat.suffix && (
                      <span className="ml-0.5 text-[#B56852]">{stat.suffix}</span>
                    )}
                  </p>
                  <span className="mt-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-espresso/60">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom row: Community sessions & podcasts */}
            <div className="grid grid-cols-1 divide-y divide-beige/40 border-t border-beige/45 bg-ivory/45 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col items-center justify-center gap-2 px-8 py-7 text-center sm:flex-row sm:gap-4 sm:py-8 sm:text-left"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B56852]/[0.08]">
                    <StatIcon type={item.icon} />
                  </span>
                  <div>
                    <p className="font-display text-xl font-medium leading-tight text-forest-deep sm:text-2xl">
                      {item.title}
                    </p>
                    <p className="mt-0.5 font-sans text-xs tracking-wide text-espresso/60">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
