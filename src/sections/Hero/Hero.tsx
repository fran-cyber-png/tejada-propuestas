import Button from '../../components/Button'
import heroBg from '../../assets/hero/hero-banner-corregido.png'
import heroPortrait from '../../assets/hero/tejada-senalando.png'
import logo from '../../assets/brand/dr-tejada-logo.png'
import tagline from '../../assets/brand/todos-a-la-accion.svg'
import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__bg">
        <img src={heroBg} alt="" aria-hidden="true" />
        <div className="hero__overlay hero__overlay--blue" />
        <div className="hero__overlay hero__overlay--gradient" />
        <div className="hero__scrim" />
      </div>

      <div className="hero__inner container">
        <div className="hero__portrait">
          <img src={heroPortrait} alt="Dr. Alberto Tejada" />
        </div>

        <div className="hero__content">
          <h1 className="hero__title">¡Muévete Lima!</h1>
          <img className="hero__badge-img" src={logo} alt="Dr. Tejada" />
          <img className="hero__tagline" src={tagline} alt="¡Todos a la acción!" />

          <div className="hero__actions">
            <Button href="#propuestas" variant="dark">
              Conoce mis propuestas
            </Button>
            <Button href="#formulario" variant="light">
              Súmate a la acción
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
