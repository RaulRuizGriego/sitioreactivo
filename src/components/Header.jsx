import { useState } from 'react'

export default function Header() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="header">
      <div className="header__barra">
        <a className="header__logo" href="#inicio">Ruta Verde</a>
        <button
          className="header__boton"
          type="button"
          aria-expanded={abierto}
          aria-label="Abrir menú"
          onClick={() => setAbierto(!abierto)}
        >
          ☰
        </button>
      </div>
      <nav className={abierto ? 'nav nav--abierto' : 'nav'}>
        <ul className="nav__lista">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#rutas">Rutas</a></li>
          <li><a href="#consejos">Consejos</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>
    </header>
  )
}
