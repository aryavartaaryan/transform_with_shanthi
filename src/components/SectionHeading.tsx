import Reveal from './Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <Reveal
      className={`flex flex-col gap-5 ${alignment} ${className}`}
      viewport={{ once: true }}
    >
      {eyebrow && (
        <span className={`eyebrow ${light ? '!text-champagne' : ''}`}>{eyebrow}</span>
      )}
      <h2
        className={`heading-lg text-4xl sm:text-5xl lg:text-[3.25rem] text-balance max-w-3xl ${
          light ? 'text-ivory' : ''
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-2xl text-pretty font-sans text-base leading-relaxed sm:text-lg ${
            light ? 'text-ivory/75' : 'text-espresso/70'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
