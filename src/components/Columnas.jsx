export default function Columnas() {
  return (
    <section className="columnas" id="inicio">
      <article className="columnas__principal">
        <h1 className="titulo">Explora la naturaleza a tu ritmo</h1>
        <p>
          Ruta Verde reúne senderos para todos los niveles, desde paseos cortos con la familia hasta ascensos
          que ponen a prueba la resistencia. Cada ruta incluye una descripción clara para que sepas qué esperar.
        </p>
        <p>
          Antes de salir, revisa el clima, lleva agua suficiente y avisa a alguien de tu itinerario. Caminar
          con cuidado y respeto por el entorno ayuda a que todos puedan disfrutar de estos lugares.
        </p>
      </article>
      <aside className="columnas__secundaria" id="contacto">
        <h2>Información útil</h2>
        <ul>
          <li>Horario: lunes a sábado, 7:00 a 18:00</li>
          <li>Teléfono: 664 000 0000</li>
          <li>Correo: contacto@rutaverde.mx</li>
          <li><a href="#rutas">Ver todas las rutas</a></li>
          <li><a href="#consejos">Consejos de seguridad</a></li>
        </ul>
      </aside>
    </section>
  )
}
