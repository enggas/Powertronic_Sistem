import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../auth/hooks/useAuth'
import { enlacesNav } from '../data/landingData'
import './navbar.css'

export const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const { estaAutenticado } = useAuth()
  const cerrarMenu = () => setMenuAbierto(false)

  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#inicio" className="logo">
          Power<span>tronic</span>
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-label="Abrir menú"
          aria-expanded={menuAbierto}
          onClick={() => setMenuAbierto((valor) => !valor)}
        >
          ☰
        </button>

        <nav className={`nav__links ${menuAbierto ? 'is-open' : ''}`}>
          {enlacesNav.map((enlace) => (
            <a key={enlace.href} href={enlace.href} onClick={cerrarMenu}>
              {enlace.texto}
            </a>
          ))}
          <Link
            to={estaAutenticado ? '/panel' : '/login'}
            className="nav__cta"
            onClick={cerrarMenu}
          >
            {estaAutenticado ? 'Mi panel' : 'Iniciar sesión'}
          </Link>
        </nav>
      </div>
    </header>
  )
}