import { Link } from 'react-router-dom'
import { ArrowRight } from './icons'

interface CTAButtonProps {
  to?: string
  href?: string
  variant?: 'primary' | 'outline' | 'light'
  label: string
  className?: string
  external?: boolean
}

export default function CTAButton({
  to,
  href,
  variant = 'primary',
  label,
  className = '',
  external = false,
}: CTAButtonProps) {
  const classes = {
    primary: 'btn-primary',
    outline: 'btn-outline',
    light: 'btn-light',
  }[variant]

  const inner = (
    <>
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" />
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={`${classes} ${className}`}
      >
        {inner}
      </a>
    )
  }

  if (to) {
    return (
      <Link to={to} className={`${classes} ${className}`}>
        {inner}
      </Link>
    )
  }

  return (
    <button type="button" className={`${classes} ${className}`}>
      {inner}
    </button>
  )
}
