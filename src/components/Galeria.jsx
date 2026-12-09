import Tarjeta from './Tarjeta.jsx'
import { tarjetas } from '../data/tarjetas.js'

export default function Galeria() {
  return (
    <section className="galeria" id="rutas">
      <h2 className="galeria__titulo">Rutas destacadas</h2>
      <div className="galeria__rejilla">
        {tarjetas.map((tarjeta) => (
          <Tarjeta
            key={tarjeta.id}
            titulo={tarjeta.titulo}
            descripcion={tarjeta.descripcion}
            imagen={tarjeta.imagen}
            alt={tarjeta.alt}
          />
        ))}
      </div>
    </section>
  )
}
