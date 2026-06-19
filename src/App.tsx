import Propuestas from './sections/Propuestas/Propuestas'
import { useScrollReveal } from './hooks/useScrollReveal'
import './App.css'

function App() {
  useScrollReveal()
  return (
    <main>
      <Propuestas />
    </main>
  )
}

export default App
