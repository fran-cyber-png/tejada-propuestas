import { useEffect, useState } from 'react'
import Logo from '../../components/Logo'
import { IconMenu, IconClose } from '../../components/Icons'
import './Header.css'

const links = [
  { href: '/#sobre-mi', label: 'Sobre mi' },
  { href: '/#legado', label: 'Legado' },
  { href: '/#trayectoria', label: 'Trayectoria' },
  { href: '/#propuestas', label: 'Propuestas' },
  { href: '/blog', label: 'Mi Blog' },
]

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner container">
        <Logo />

        <nav className="header__nav" aria-label="Navegación principal">
          <ul className="header__menu">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="header__burger"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <IconClose size={42} /> : <IconMenu size={42} />}
        </button>
      </div>

      <div className={`header__mobile ${open ? 'is-open' : ''}`}>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Header
