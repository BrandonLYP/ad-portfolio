import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Stack from './components/Stack'
import Proyectos from './components/Proyectos'
import Contacto from './components/Contacto'

function App() {

  return (
    <>
      <Navbar />
      <main>
          <Hero />
          <Sobre />
          <Stack />
          <Proyectos />
          <Contacto />
      </main>
    </>
  )
}

export default App
