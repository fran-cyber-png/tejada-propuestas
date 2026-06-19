import { legadoItems } from '../../data/legado'
import fondoLegado from '../../assets/agenda/Enmascarar grupo 62.png'
import './Legado.css'

function Legado() {
  return (
    <section id="legado" className="legado" style={{ backgroundImage: `url(${fondoLegado})` }}>
      <div className="container">
        <header className="legado__head" data-reveal="up">
          <h2 className="legado__title">Legado</h2>
          <p className="legado__sub">
            Cada identidad aporta una <strong>manera única de mirar la ciudad.</strong><br />
            Juntas forman un enfoque integral para gobernar Lima.
          </p>
        </header>

        <div className="legado__grid" data-reveal-group="120">
          {legadoItems.map((item) => {
            return (
              <article className="legado__card" data-reveal="up" key={item.title}>
                <span className="legado__icon">
                  <img src={item.img} alt={item.title} />
                </span>
                <h3 className="legado__card-title">{item.title}</h3>
                <span className="legado__card-divider" aria-hidden="true" />
                <p className="legado__card-text">{item.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Legado
