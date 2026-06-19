import { IconInstagram, IconFacebook } from '../../components/Icons'
import logo from '../../assets/agenda/Grupo 17101.svg'

import qrCampana from '../../assets/formulario/qr-tejada.jpeg'
import './Footer.css'

const enlacesCol1 = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#legado', label: 'Legado' },
  { href: '#trayectoria', label: 'Trayectoria' },
]
const enlacesCol2 = [
  { href: '#propuestas', label: 'Propuestas' },
  { href: '#mi-blog', label: 'Mi Blog' },
]

function Footer() {
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <a className="footer__logo" href="#hero" aria-label="Dr. Tejada — inicio">
            <img src={logo} alt="Dr. Tejada" />
          </a>
        </div>

        <nav className="footer__col" aria-label="Enlaces">
          <h4>Enlaces</h4>
          <ul>
            {enlacesCol1.map((e) => (
              <li key={e.href}>
                <a href={e.href}>{e.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Más enlaces">
          <h4>&nbsp;</h4>
          <ul>
            {enlacesCol2.map((e) => (
              <li key={e.href}>
                <a href={e.href}>{e.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h4>Síguenos</h4>
          <div className="footer__social">
            <a
              href="https://www.instagram.com/dralbertotejada/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Alberto Tejada"
            >
              <IconInstagram size={36} />
              <span>dralbertotejada</span>
            </a>
            <a
              href="https://www.facebook.com/albertotejadape"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Alberto Tejada"
            >
              <IconFacebook size={36} />
              <span>albertotejadape</span>
            </a>
          </div>
        </div>

        <div className="footer__qr">
          <div className="footer__qr-box">
            <img src={qrCampana} alt="Código QR de la campaña" />
          </div>
          <span>Escaneá y sumate</span>
        </div>

        <button
          type="button"
          className="footer__top"
          onClick={scrollTop}
          aria-label="Volver arriba"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M12 19V5M6 11l6-6 6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </footer>
  )
}

export default Footer
