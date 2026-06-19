import { Link } from 'react-router-dom'
import './MiBlog.css'

type Post = {
  date: string
  category: string
  title: string
  featured?: boolean
}

const posts: Post[] = [
  {
    date: '28-AGO-2026',
    category: 'SEGURIDAD',
    title: 'Tejada: liderazgo, experiencia y vocación de servicio para Lima',
    featured: true,
  },
  {
    date: '28-AGO-2026',
    category: 'SALUD',
    title: 'Gestión que cumple: más salud para los vecinos de Lima',
  },
  {
    date: '28-AGO-2026',
    category: 'EDUCACIÓN',
    title: 'Gestión que transforma: resultados reales para Lima.',
  },
]

function BookmarkIcon() {
  return (
    <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true">
      <path d="M1 1h16v20l-8-5-8 5V1z" fill="currentColor" />
    </svg>
  )
}

function MiBlog() {
  const featured = posts.find((p) => p.featured)!
  const side = posts.filter((p) => !p.featured)

  return (
    <section id="mi-blog" className="miblog">
      <div className="miblog__inner container">
        <div className="miblog__head">
          <h2 className="miblog__title">
            <span className="miblog__title-bar" />
            MI BLOG
          </h2>
          <Link to="/blog" className="miblog__ver-todo">VER TODO</Link>
        </div>

        <div className="miblog__grid">
          <article className="miblog__featured">
            <div className="miblog__featured-img" />
            <div className="miblog__featured-overlay">
              <p className="miblog__meta">
                <BookmarkIcon />
                <span>{featured.date} / {featured.category}</span>
              </p>
              <h3 className="miblog__featured-title">{featured.title}</h3>
            </div>
          </article>

          <div className="miblog__side">
            {side.map((post) => (
              <article className="miblog__card" key={post.title}>
                <div className="miblog__card-img" />
                <div className="miblog__card-content">
                  <p className="miblog__meta">
                    <BookmarkIcon />
                    <span>{post.date} / {post.category}</span>
                  </p>
                  <h3 className="miblog__card-title">{post.title}</h3>
                  <Link to="/blog" className="miblog__ver-mas">VER MÁS &rsaquo;</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MiBlog
