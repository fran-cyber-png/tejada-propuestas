import type { ReactNode } from 'react'
import imgArbitro from '../assets/agenda/Grupo 16847.png'
import imgMedico from '../assets/agenda/Grupo 16849.png'
import imgGestor from '../assets/agenda/Grupo 16851.png'

export interface LegadoItem {
  img: string
  title: string
  text: ReactNode
}

export const legadoItems: LegadoItem[] = [
  {
    img: imgArbitro,
    title: 'Árbitro',
    text: <><strong>Su trayectoria como árbitro FIFA</strong> evidencia capacidad de liderazgo, justicia y toma de decisiones en contextos complejos.</>,
  },
  {
    img: imgMedico,
    title: 'Médico',
    text: <><strong>Su experiencia como médico</strong><br />urólogo refleja vocación de servicio y compromiso con el bienestar de las familias.</>,
  },
  {
    img: imgGestor,
    title: 'Gestor',
    text: <><strong>Su tiempo como alcalde</strong><br />y exministro demuestra<br />capacidad de gestión<br />y resultados comprobados.</>,
  },
]
