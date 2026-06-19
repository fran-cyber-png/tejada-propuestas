// Íconos SVG inline (stroke para UI, filled para marcas)
interface IconProps {
  className?: string
  size?: number
}

const base = (size = 24) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': true as const,
})

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const IconWhistle = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path {...stroke} d="M3 11a5 5 0 0 0 5 5h4l5 3v-6a6 6 0 0 0-6-6H8" />
    <path {...stroke} d="M8 5h5M10.5 5v3" />
    <circle cx="8" cy="11" r="1.4" fill="currentColor" stroke="none" />
  </svg>
)

export const IconMedical = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path {...stroke} d="M6 3v5a4 4 0 0 0 8 0V3" />
    <path {...stroke} d="M4 3h3M13 3h3" />
    <path {...stroke} d="M10 16v1a4 4 0 0 0 8 0v-2" />
    <circle cx="18" cy="13" r="2" {...stroke} />
  </svg>
)

export const IconBuilding = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path {...stroke} d="M4 21V6l8-3 8 3v15" />
    <path {...stroke} d="M3 21h18" />
    <path {...stroke} d="M9 21v-4h6v4" />
    <path {...stroke} d="M8.5 9h.01M12 9h.01M15.5 9h.01M8.5 13h.01M15.5 13h.01" />
  </svg>
)

export const IconCheck = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path
      d="M5 12.5l4.5 4.5L19 7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const IconWhatsApp = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path
      fill="currentColor"
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.13c-.25.69-1.45 1.32-2 1.4-.51.08-1.16.11-1.87-.12-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.59-.37.79-.37l.57.01c.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.39-.45.53-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.71.81 2 .96.3.15.5.22.57.35.07.12.07.71-.18 1.4Z"
    />
  </svg>
)

export const IconInstagram = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" {...stroke} />
    <circle cx="12" cy="12" r="4" {...stroke} />
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
  </svg>
)

export const IconFacebook = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path
      fill="currentColor"
      d="M14 8.5V7c0-.7.3-1 1-1h1.5V3H14c-2.2 0-3.5 1.3-3.5 3.6V8.5H8V12h2.5v9H14v-9h2.3l.5-3.5H14Z"
    />
  </svg>
)

export const IconMenu = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path {...stroke} d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const IconClose = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path {...stroke} strokeWidth="2" d="M6 6l12 12M18 6L6 18" />
  </svg>
)
