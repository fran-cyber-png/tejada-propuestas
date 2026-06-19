import './BlogLista.css'

type Post = {
  date: string
  category: string
  titleBold: string
  titleNormal: string
}

const posts: Post[] = [
  {
    date: '28-AGO-2026',
    category: 'SEGURIDAD',
    titleBold: 'Tejada,',
    titleNormal: ' Resultados, Experiencia y Vocación',
  },
  {
    date: '28-AGO-2026',
    category: 'SALUD',
    titleBold: 'Gestión que cumple,',
    titleNormal: ' Oportunidades para los vecinos de Lima',
  },
  {
    date: '28-AGO-2026',
    category: 'EDUCACIÓN',
    titleBold: 'Gestión que Transforma:',
    titleNormal: ' 4 años de resultados reales para Lima.',
  },
]

function BookmarkIcon() {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true">
      <path d="M1 1h14v18l-7-4.5L1 19V1z" fill="currentColor" />
    </svg>
  )
}

function BlogLista() {
  return (
    <section id="blog-lista" className="bloglista">
      <div className="bloglista__inner container">
        <header className="bloglista__head">
          <h2 className="bloglista__title">MI BLOG</h2>
          <p className="bloglista__subtitle">
            Conoce las acciones, proyectos y resultados que impulsan el desarrollo de Lima.
          </p>
        </header>

        <div className="bloglista__grid">
          {posts.map((post) => (
            <article className="bloglista__card" key={post.titleBold}>
              <div className="bloglista__card-img" />
              <div className="bloglista__card-content">
                <p className="bloglista__meta">
                  <BookmarkIcon />
                  <span>{post.date} / {post.category}</span>
                </p>
                <h3 className="bloglista__card-title">
                  <strong>{post.titleBold}</strong>{post.titleNormal}
                </h3>
                <a href="#blog-lista" className="bloglista__ver-mas">VER MÁS &rsaquo;</a>
              </div>
            </article>
          ))}
        </div>

        <div className="bloglista__footer">
          <a href="#blog-lista" className="bloglista__ver-todos">
            VER TODOS LOS ARTÍCULOS <span>&#8964;</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default BlogLista
