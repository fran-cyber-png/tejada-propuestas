import './MiAgenda.css'
import lima from '../../assets/agenda/lima-posible.png'
import seguridad from '../../assets/agenda/seguridad-metropolitana.png'
import masVerde from '../../assets/agenda/mas-verde.png'
import salud from '../../assets/agenda/salud.png'

const notas = [
  {
    img: seguridad,
    alt: 'Policías metropolitanos en formación',
    categoria: 'Seguridad',
    titulo: 'Seguridad\nmetropolitana: Del\npatrullaje al dato.',
  },
  {
    img: masVerde,
    alt: 'Trabajador municipal en un jardín con flores',
    categoria: 'Espacio público',
    titulo: 'Más verde:\nUn nuevo cinturón\nUrbano.',
  },
  {
    img: salud,
    alt: 'Adultos mayores atendidos en la ciudad',
    categoria: 'Salud',
    titulo: 'Atención primaria como\npuerta de entrada\na la ciudad.',
  },
]

function MiAgenda() {
  return (
    <section id="agenda" className="agenda">
      <div className="agenda__inner">
      <header className="agenda__header" data-reveal="up">
        <h2 className="agenda__title">
          <span className="agenda__title-top">Agenda</span>
          <span className="agenda__title-bottom">Metropolitana</span>
        </h2>
        <span className="agenda__rule" aria-hidden="true" />
      </header>

      <div className="agenda__grid">
        {/* Tarjeta destacada */}
        <article className="agenda__feature" data-reveal="left">
          <img className="agenda__feature-img" src={lima} alt="Vecinos plantando un árbol en un parque de Lima" />
          <div className="agenda__feature-overlay">
            <p className="agenda__meta">
              <span>Destacado</span>
              <span className="agenda__dot" aria-hidden="true">&bull;</span>
              <span>Ciudad</span>
              <span className="agenda__dot" aria-hidden="true">&bull;</span>
              <span>8 min</span>
            </p>
            <h3 className="agenda__feature-title">
              {'Lima posible: un plan para los\nPróximo mil días'}
            </h3>
          </div>
          <a className="agenda__feature-link" href="#" aria-label="Leer la nota destacada: Lima posible" />
        </article>

        {/* Lista de notas */}
        <ul className="agenda__notes" data-reveal-group="100">
          {notas.map((nota) => (
            <li className="agenda__note" data-reveal="right" key={nota.titulo}>
              <div className="agenda__note-thumb">
                <img src={nota.img} alt={nota.alt} loading="lazy" />
              </div>
              <div className="agenda__note-body">
                <p className="agenda__note-cat">{nota.categoria}</p>
                <h4 className="agenda__note-title">{nota.titulo}</h4>
                <a className="agenda__note-link" href="#">
                  Leer nota completa
                  <span className="agenda__chevron" aria-hidden="true">&rsaquo;</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  )
}

export default MiAgenda
