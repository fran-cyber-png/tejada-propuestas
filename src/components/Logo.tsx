import logo from '../assets/brand/dr-tejada-logo.png'
import './Logo.css'

interface LogoProps {
  className?: string
}

/** Logo oficial DR. TEJADA (PNG con transparencia, export del diseño). */
function Logo({ className = '' }: LogoProps) {
  return (
    <a href="/" className={`logo ${className}`.trim()} aria-label="Dr. Tejada — inicio">
      <img src={logo} alt="Dr. Tejada" />
    </a>
  )
}

export default Logo
