import Header from './components/Header.jsx'
import Columnas from './components/Columnas.jsx'
import Galeria from './components/Galeria.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
      <main className="contenido">
        <Columnas />
        <Galeria />
      </main>
      <Footer />
    </>
  )
}
