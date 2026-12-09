export default function Tarjeta({ titulo, descripcion, imagen, alt }) {
  return (
    <article className="tarjeta">
      <img className="tarjeta__imagen" src={imagen} alt={alt} loading="lazy" />
      <div className="tarjeta__cuerpo">
        <h3 className="tarjeta__titulo">{titulo}</h3>
        <p>{descripcion}</p>
      </div>
    </article>
  )
}
