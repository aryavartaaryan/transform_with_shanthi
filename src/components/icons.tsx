interface IconProps {
  className?: string
}

export const ArrowRight = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const ArrowLeft = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </svg>
)

export const Menu = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
)

export const Close = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

export const Instagram = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const LinkedIn = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.79-2.95-1.79 0-2.04 1.4-2.04 2.85V21H9V9z" />
  </svg>
)

export const WhatsApp = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.76.5 3.44 1.45 4.94L2 22l5.25-1.36c1.38.76 2.92 1.16 4.5 1.16 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.86 14.07c-.24.66-1.4 1.28-1.96.71-.55-.57-.71-1.4-.94-2.06-.23-.66-1.39-1.7-2.55-2.56-.65-.47-.97-.72-1.43-.48-.46.24-1.02.66-1.76.44-.74-.23-2.02.03-3.25 1.35-1.23 1.32-1.58 2.5-1.82 3.2-.23.7-.07 1.45.37 1.85.44.42 1.2.8 1.91.63.71-.17 1.57-.72 1.96-1.42.39-.7.39-1.55-.02-2.11-.4-.56-1.2-1.09-1.65-1.42-.45-.33-.56-.5-.8-.26-.24.24-.5.71-.41 1.37.09.66.71 1.47 1.33 1.92.62.45 1.35.6 2.02.42.67-.18 1.1-.71 1.26-1.38.15-.67.05-1.27-.19-1.73-.24-.46-1.09-1.4-1.54-2.06-.45-.66-.35-1.22-.35-1.31.00-.09-.42.16-.94.5-.52.34-1.29.71-2.03.84-.74.13-1.45-.13-1.86-.5-.41-.37-.54-.9-.38-1.5.16-.6.71-1.16 1.26-1.53.55-.37 1.12-.5 1.64-.37.52.13.95.39 1.35.71.4.32.71.72.71 1.15.00.43-.24 1.27-.35 1.66z" />
  </svg>
)

export const Mail = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)

export const Leaf = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 8-4 13-9 13Z" />
    <path d="M4 20c2-6 6-9 12-11" />
  </svg>
)

export const Check = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const Quote = ({ className = 'h-8 w-8' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.83v-6.83H5.5A3.67 3.67 0 0 1 9.17 7.5V6h-2Zm10 0A5.17 5.17 0 0 0 12 11.17V18h6.83v-6.83H15.5a3.67 3.67 0 0 1 3.67-3.67V6h-2Z" />
  </svg>
)
