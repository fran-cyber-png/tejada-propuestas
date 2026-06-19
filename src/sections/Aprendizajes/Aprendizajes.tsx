import Button from '../../components/Button'
import { IconCheck } from '../../components/Icons'
import aprendizajesImg from '../../assets/aprendizajes/tejada-casual.webp'
import detalleRojo from '../../assets/aprendizajes/detalle-rojo.png'
import fondoPanel from '../../assets/agenda/Grupo 28380.png'
import './Aprendizajes.css'

const bullets = [
  { lead: 'En el fútbol,', rest: ' en la medicina y en las calles de mi distrito.' },
  { lead: 'Mi padre me enseñó', rest: ' el valor de las reglas, la justicia y el servicio.' },
  { lead: 'Desde ahí nace mi compromiso:', rest: ' trabajar por una Lima más ordenada, más segura y más humana.' },
]

function Aprendizajes() {
  return (
    <section id="sobre-mi" className="aprendizajes">
      <div className="aprendizajes__media" data-reveal="left">
        <img src={detalleRojo} alt="" className="aprendizajes__detalle-rojo" aria-hidden="true" />
        <img src={fondoPanel} alt="" className="aprendizajes__media-bg" aria-hidden="true" />
        <img src={aprendizajesImg} alt="Dr. Alberto Tejada" className="aprendizajes__candidate" />
      </div>
      <div className="aprendizajes__inner">
        <div className="aprendizajes__content" data-reveal="right">
          <span className="eyebrow">Una vida de aprendizajes</span>
          <h2 className="aprendizajes__title">
            Aprendí en <span className="text-red">muchas canchas</span>
          </h2>
          <span className="aprendizajes__title-bar" />
          <ul className="aprendizajes__list">
            {bullets.map((b, i) => (
              <li key={i}>
                <span className="aprendizajes__check">
                  <IconCheck size={18} />
                </span>
                <span>
                  <strong>{b.lead}</strong>
                  {b.rest}
                </span>
              </li>
            ))}
          </ul>
          <Button href="#trayectoria" variant="primary">
            Conóceme aquí
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Aprendizajes
