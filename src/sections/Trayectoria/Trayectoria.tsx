import { useState, type ComponentType } from 'react'
import {
  MedicoIcon,
  ArbitroIcon,
  AlcaldeIcon,
  DirectorIcon,
  MinistroIcon,
  CandidatoIcon,
} from './icons'
import medicoImg from '../../assets/trayectoria/medico-urologo.jpg'
import arbitroImg from '../../assets/trayectoria/arbitro-fifa.jpg'
import alcalde2003Img from '../../assets/trayectoria/alcalde-2003.jpg'
import directorImg from '../../assets/trayectoria/director-andromed.jpg'
import alcalde2007Img from '../../assets/trayectoria/alcalde-2007.jpg'
import ministroImg from '../../assets/trayectoria/ministro-salud.jpg'
import alcalde2019Img from '../../assets/trayectoria/alcalde-2019.jpg'
import candidatoImg from '../../assets/trayectoria/candidato-2026.jpg'
import './Trayectoria.css'

type Milestone = {
  period: string
  role: string
  description: string
  Icon: ComponentType<{ className?: string }>
  image?: string
}

const MILESTONES: Milestone[] = [
  {
    period: '1981 - 2000',
    role: 'Médico\nUrólogo',
    description:
      'Inicié mi carrera médica en el Hospital de la Fuerza Aérea del Perú, donde consolidé mi vocación por la salud, el cuidado y el servicio.',
    Icon: MedicoIcon,
    image: medicoImg,
  },
  {
    period: '1993 - 1998',
    role: 'Árbitro\nFIFA',
    description:
      'Representé al Perú como árbitro FIFA en partidos internacionales y torneos de alto nivel, incluyendo las Copas del Mundo de 1994 y 1998.',
    Icon: ArbitroIcon,
    image: arbitroImg,
  },
  {
    period: '2003 - 2006',
    role: 'Alcalde de\nSan Borja',
    description:
      'Asumí mi primera gestión municipal con una visión clara: construir un distrito más ordenado, saludable y cercano al vecino.',
    Icon: AlcaldeIcon,
    image: alcalde2003Img,
  },
  {
    period: '2006 - Actualidad',
    role: 'Director Médico\nde Andromed',
    description:
      'Fundé y dirijo ANDROMED, Instituto de Urología, Andrología y Sexología, desde donde continúo ejerciendo mi labor médica y profesional.',
    Icon: DirectorIcon,
    image: directorImg,
  },
  {
    period: '2007 - 2010',
    role: 'Alcalde de\nSan Borja',
    description:
      'Fui reelegido alcalde y continué impulsando servicios, espacios públicos, seguridad y calidad de vida para los vecinos.',
    Icon: AlcaldeIcon,
    image: alcalde2007Img,
  },
  {
    period: '2011 - 2012',
    role: 'Ministro\nde Salud',
    description:
      'Asumí el Ministerio de Salud del Perú, liderando políticas públicas de salud a nivel nacional con enfoque en la ciudadanía.',
    Icon: MinistroIcon,
    image: ministroImg,
  },
  {
    period: '2019 - 2022',
    role: 'Alcalde de\nSan Borja',
    description:
      'Regresé a la gestión municipal para fortalecer programas de salud, seguridad, tecnología, áreas verdes y ciudad inteligente.',
    Icon: AlcaldeIcon,
    image: alcalde2019Img,
  },
  {
    period: '2026',
    role: 'Candidato\na Lima',
    description:
      'Hoy asumo un nuevo desafío: poner mi experiencia como árbitro, médico y gestor al servicio de una Lima más segura, saludable y vivible.',
    Icon: CandidatoIcon,
    image: candidatoImg,
  },
]

function Trayectoria() {
  const [active, setActive] = useState(0)
  const current = MILESTONES[active]

  const goPrev = () => setActive((i) => Math.max(0, i - 1))
  const goNext = () => setActive((i) => Math.min(MILESTONES.length - 1, i + 1))

  return (
    <section id="trayectoria" className="trayectoria">
      <div className="trayectoria__inner">
      <header className="trayectoria__head" data-reveal="up">
        <h2 className="trayectoria__title">Trayectoria</h2>
        <span className="trayectoria__title-bar" />
        <p className="trayectoria__subtitle">
          Cada capítulo es una decisión, una responsabilidad, una lección.
        </p>
      </header>

      <hr className="trayectoria__divider" />

      <div className="trayectoria__stage">
        <div className="trayectoria__media" data-reveal="left">
          <img src={current.image} alt={current.role.replace('\n', ' ')} />
        </div>

        <div className="trayectoria__detail" data-reveal="right">
          <p key={`period-${active}`} className="trayectoria__period trayectoria__swap">{current.period}</p>
          <h3 key={`role-${active}`} className="trayectoria__role trayectoria__swap">{current.role}</h3>
          <p key={`desc-${active}`} className="trayectoria__description trayectoria__swap">{current.description}</p>

          <div className="trayectoria__nav">
            <button
              type="button"
              className="trayectoria__arrow"
              onClick={goPrev}
              disabled={active === 0}
              aria-label="Hito anterior"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className="trayectoria__arrow trayectoria__arrow--primary"
              onClick={goNext}
              disabled={active === MILESTONES.length - 1}
              aria-label="Hito siguiente"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="trayectoria__timeline" role="tablist" aria-label="Línea de tiempo" data-reveal="up">
        {MILESTONES.map((item, index) => {
          const { Icon } = item
          const isActive = index === active
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`trayectoria__node${isActive ? ' is-active' : ''}`}
              onClick={() => setActive(index)}
            >
              <span className="trayectoria__node-dot">
                <Icon className="trayectoria__node-icon" />
              </span>
              <span className="trayectoria__node-period">{item.period}</span>
              <span className="trayectoria__node-role">{item.role}</span>
            </button>
          )
        })}
      </div>
      </div>
    </section>
  )
}

export default Trayectoria
