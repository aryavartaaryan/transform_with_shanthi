import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Delay in seconds */
  delay?: number
  /** 'up' for translate-Y fade, 'fade' for pure opacity */
  variant?: 'up' | 'fade'
  as?: 'div' | 'section' | 'span' | 'li' | 'article'
  /** Optional marker for light-on-dark contexts (styling applied by children) */
  light?: boolean
  /** Override the default whileInView viewport margin */
  viewport?: { once: boolean; margin?: string }
}

/**
 * Scroll-reveal wrapper. Respects prefers-reduced-motion via framer-motion.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  variant = 'up',
  as = 'div',
  light: _light,
  viewport,
}: RevealProps) {
  const reduceMotion = useReducedMotion()
  const MotionTag = motion[as]

  if (reduceMotion) {
    const Tag = as as keyof JSX.IntrinsicElements
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return <Tag className={className}>{children}</Tag>
  }

  const variants = {
    hidden: { opacity: 0, y: variant === 'up' ? 28 : 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay },
    },
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport ?? { once: true, margin: '-80px' }}
      variants={variants}
    >
      {children}
    </MotionTag>
  )
}
