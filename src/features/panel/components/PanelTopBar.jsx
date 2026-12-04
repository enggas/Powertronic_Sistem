import { Link } from 'react-router-dom'

export const PanelTopBar = ({ nombre, rolEtiqueta, cerrando, onCerrarSesion }) => (
  <header className="panel-top">
    <div className="panel-top__inner">
      <Link to="/" className="panel-top__logo">
        Power<span>tronic</span>
      </Link>

      <div className="panel-top__user">
        <span className="panel-top__name">{nombre}</span>
        <span className="panel-top__rol">{rolEtiqueta}</span>
        <button
          type="button"
          className="panel-top__salir"
          onClick={onCerrarSesion}
          disabled={cerrando}
        >
          {cerrando ? 'Cerrando sesión...' : 'Cerrar sesión'}
        </button>
      </div>
    </div>
  </header>
)