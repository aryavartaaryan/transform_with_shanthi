import type { ReactNode } from 'react'
import Reveal from './Reveal'
import { siteConfig } from '../config/site'

interface PolicyLayoutProps {
  eyebrow: string
  title: string
  updated: string
  intro?: string
  children: ReactNode
}

export default function PolicyLayout({
  eyebrow,
  title,
  updated,
  intro,
  children,
}: PolicyLayoutProps) {
  return (
    <div className="bg-ivory">
      <header className="border-b border-beige/60 pt-36 pb-20 sm:pb-28">
        <div className="container-prose">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="heading-xl mt-5 text-4xl text-balance sm:text-5xl">{title}</h1>
            {intro && (
              <p className="mt-6 text-pretty font-sans text-base leading-relaxed text-espresso/70">
                {intro}
              </p>
            )}
            <p className="mt-6 font-sans text-xs uppercase tracking-wide-3 text-espresso/55">
              Last updated — {updated}
            </p>
          </Reveal>
        </div>
      </header>

      <div className="container-prose py-16 sm:py-20">
        <div className="space-y-14">{children}</div>

        <div className="mt-16 rounded-2xl bg-sand/60 p-8 text-center">
          <p className="text-pretty font-sans text-sm leading-relaxed text-espresso/75">
            Questions about these policies? Write to us at{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-forest underline underline-offset-4"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
