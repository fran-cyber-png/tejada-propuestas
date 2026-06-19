import { IconWhatsApp } from './Icons'
import './WhatsAppFloat.css'

// Canal de WhatsApp de la campaña
const WHATSAPP_URL = 'https://whatsapp.com/channel/0029VbD8gQrF6sn810DFfN1Y'

function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Únete a nuestro canal de WhatsApp"
    >
      <IconWhatsApp size={30} />
    </a>
  )
}

export default WhatsAppFloat
