import type { PolicySection as PolicySectionData } from '../data/policies'
import Reveal from './Reveal'

export default function PolicySection({ section }: { section: PolicySectionData }) {
  return (
    <Reveal>
      <section>
        <h2 className="flex items-baseline gap-4 font-display text-2xl text-forest sm:text-3xl">
          <span className="font-sans text-sm font-semibold uppercase tracking-wide-3 text-gold">
            {section.number}
          </span>
          {section.title}
        </h2>

        <div className="mt-5 space-y-4">
          {section.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-pretty font-sans text-sm leading-relaxed text-espresso/80 sm:text-base"
            >
              {p}
            </p>
          ))}
        </div>

        {section.list && (
          <ol
            className={`${
              section.list.ordered
                ? 'mt-5 space-y-3 list-decimal pl-6'
                : 'mt-5 space-y-3 list-disc pl-6'
            }`}
          >
            {section.list.items.map((item, i) => (
              <li
                key={i}
                className="text-pretty font-sans text-sm leading-relaxed text-espresso/80 sm:text-base"
              >
                {item}
              </li>
            ))}
          </ol>
        )}
      </section>
    </Reveal>
  )
}
