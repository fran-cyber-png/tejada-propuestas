import { useState, type FormEvent } from 'react'
import Button from '../../components/Button'
import { submitContactMessage } from '../../lib/bravoContact'
import formularioBg from '../../assets/formulario/fondo-formulario.png'
import formularioImg from '../../assets/formulario/tejada-formulario.png'
import formularioLima from '../../assets/formulario/lima-formulario.svg'
import tagline from '../../assets/brand/volvemos-a-la-accion.png'
import './Formulario.css'

function Formulario() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Submits the lead to Bravo (POST /v1/public/contact). The agency reads/manages
  // these from the Bravo admin panel (Mensajes), so no extra backend is needed here.
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    setError(null)
    setSending(true)
    const fd = new FormData(e.currentTarget)
    try {
      await submitContactMessage({
        nombres: String(fd.get('nombres') ?? ''),
        apellidos: String(fd.get('apellidos') ?? ''),
        correo: String(fd.get('correo') ?? ''),
        telefono: String(fd.get('telefono') ?? ''),
        motivo: String(fd.get('motivo') ?? ''),
        mensaje: String(fd.get('mensaje') ?? ''),
        website: String(fd.get('website') ?? ''),
      })
      setSent(true)
    } catch {
      setError('No pudimos enviar tu mensaje. Probá de nuevo en un momento.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="formulario" className="form-sec">
      <div className="form-sec__cta" data-reveal="up">
        <p className="form-sec__cta-title">MUÉVETE LIMA</p>
        <img className="form-sec__cta-sub" src={tagline} alt="¡Volvemos a la acción!" />
      </div>

      <div className="form-sec__body">
        <div className="form-sec__bg" aria-hidden="true">
          <img className="form-sec__bg-img" src={formularioBg} alt="" />
          <span className="form-sec__bg-overlay" />
          <img className="form-sec__lima" src={formularioLima} alt="" />
          <span className="form-sec__diagonal" aria-hidden="true" />
        </div>

        <div className="form-sec__inner container">
          <div className="form-sec__media" data-reveal="left">
            <img src={formularioImg} alt="Dr. Alberto Tejada" />
          </div>

          <div className="form-sec__content" data-reveal="up">
            <header className="form-sec__head">
              <h2>
                <span>Súmate</span>
                <span>a la acción</span>
              </h2>
              <span className="form-sec__rule" aria-hidden="true" />
              <p>Tu participación puede ayudar a construir una Lima más segura, saludable y vivible</p>
            </header>

            <div className="form-sec__card">
              {sent ? (
                <div className="form-sec__success" role="status">
                  <strong>¡Gracias por sumarte!</strong>
                  <span>Pronto nos pondremos en contacto.</span>
                </div>
              ) : (
                <form className="form-sec__form" onSubmit={handleSubmit}>
                  {/* Honeypot — hidden from real users; bots that fill it are dropped by the API. */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                  />
                  <div className="form-sec__row">
                    <label className="field">
                      <span>Nombres</span>
                      <input type="text" name="nombres" required placeholder="Tu nombre" />
                    </label>
                    <label className="field">
                      <span>Apellidos</span>
                      <input type="text" name="apellidos" required placeholder="Tus apellidos" />
                    </label>
                  </div>
                  <div className="form-sec__row">
                    <label className="field">
                      <span>Correo</span>
                      <input type="email" name="correo" required placeholder="tu@correo.com" />
                    </label>
                    <label className="field">
                      <span>Teléfono</span>
                      <input type="tel" name="telefono" required placeholder="+51 000 000 000" />
                    </label>
                  </div>
                  <label className="field">
                    <span>Motivo del mensaje</span>
                    <select name="motivo" defaultValue="">
                      <option value="" disabled>
                        Seleccione
                      </option>
                      <option value="voluntariado">Quiero ser voluntario</option>
                      <option value="propuesta">Tengo una propuesta</option>
                      <option value="consulta">Consulta general</option>
                      <option value="otro">Otro</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Mensaje opcional</span>
                    <textarea name="mensaje" rows={5} placeholder="Cuéntamos cómo te gustaría sumarte" />
                  </label>
                  <Button type="submit" variant="dark" className="form-sec__submit" disabled={sending}>
                    {sending ? 'Enviando…' : 'Quiero sumarme'}
                  </Button>
                  {error && (
                    <p className="form-sec__error" role="alert">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Formulario
