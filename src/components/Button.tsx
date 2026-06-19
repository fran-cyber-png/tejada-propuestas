import type { ReactNode } from 'react'
import './Button.css'

type Variant = 'primary' | 'dark' | 'light' | 'ghost'

interface ButtonProps {
  href?: string
  variant?: Variant
  children: ReactNode
  icon?: boolean
  className?: string
  type?: 'button' | 'submit'
  onClick?: () => void
  disabled?: boolean
}

function ArrowIcon() {
  return (
    <svg className="btn__arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M4 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Button({
  href,
  variant = 'primary',
  children,
  icon = true,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
}: ButtonProps) {
  const cls = `btn btn--${variant} ${className}`.trim()
  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowIcon />}
    </>
  )

  if (href) {
    return (
      <a className={cls} href={href} onClick={onClick} aria-disabled={disabled || undefined}>
        {content}
      </a>
    )
  }
  return (
    <button className={cls} type={type} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  )
}

export default Button
