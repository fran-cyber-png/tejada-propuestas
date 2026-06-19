import { useState } from 'react'
import './Propuestas.css'
import imgPropuestas from '../../assets/propuestas/propuestas-imagen.png'

type Propuesta = {
  title: string
  lead: string
  description: string
}

const propuestas: Propuesta[] = [
  {
    title: 'SALUD',
    lead: 'Acerquemos la salud al vecino.',
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.",
  },
  {
    title: 'Deporte',
    lead: 'Espacio de prevención, integración y desarrollo humano',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type.',
  },
  {
    title: 'Áreas verdes',
    lead: 'Lima merece respirar mejor, ser segura y ser vivida por sus vecinos.',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type.',
  },
  {
    title: 'Tecnología',
    lead: 'Gestión inteligente, de datos y herramientas digitales para mejorar la ciudad.',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type.',
  },
  {
    title: 'Seguridad',
    lead: 'Lima necesita recuperar la tranquilidad con autoridad, orden y prevención.',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type.',
  },
]

function Propuestas() {
  const [openIndex, setOpenIndex] = useState<number>(0)

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section id="propuestas" className="propuestas">
      <div className="propuestas__inner">
        <div className="propuestas__media">
          <img
            src={imgPropuestas}
            alt="El Dr. Tejada acompañando a una vecina adulta mayor"
            className="propuestas__img"
            loading="lazy"
          />
        </div>

        <div className="propuestas__content">
          <h2 className="propuestas__title">Propuestas</h2>
          <span className="propuestas__rule" aria-hidden="true" />

          <ul className="propuestas__accordion">
            {propuestas.map((item, index) => {
              const isOpen = openIndex === index
              const num = String(index + 1).padStart(2, '0')
              const panelId = `propuesta-panel-${index}`
              const headerId = `propuesta-header-${index}`

              return (
                <li
                  key={item.title}
                  className={
                    'propuestas__item' +
                    (isOpen ? ' propuestas__item--open' : '')
                  }
                >
                  <button
                    type="button"
                    id={headerId}
                    className="propuestas__header"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                  >
                    <span className="propuestas__num" aria-hidden="true">
                      {num}
                    </span>

                    <span className="propuestas__heading">
                      <span className="propuestas__name">{item.title}</span>
                      <span className="propuestas__lead">{item.lead}</span>
                    </span>

                    <span className="propuestas__toggle" aria-hidden="true">
                      {isOpen ? (
                        <span className="propuestas__toggle-circle">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                          >
                            <line
                              x1="2"
                              y1="7"
                              x2="12"
                              y2="7"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      ) : (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <line
                            x1="10"
                            y1="3"
                            x2="10"
                            y2="17"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <line
                            x1="3"
                            y1="10"
                            x2="17"
                            y2="10"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    className="propuestas__panel"
                    hidden={!isOpen}
                  >
                    <p className="propuestas__desc">{item.description}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Propuestas
