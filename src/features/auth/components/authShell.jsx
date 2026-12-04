import { Link } from 'react-router-dom'
import './auth.css'

const ANIO = new Date().getFullYear()

const PUNTOS = [
  'Inventario y ventas en un solo lugar',
  'Reparaciones con seguimiento',
  'Acceso según tu rol',
]

export const AuthShell = ({ titulo, subtitulo, children, pie }) => (
  <main className="auth">
    <aside className="auth__brand">
      <Link to="/" className="auth__logo">
        Power<span>tronic</span>
      </Link>

      <div className="auth__pitch">
        <h2>Gestiona tu negocio con claridad</h2>
        <p>Ventas, inventario y reparaciones organizados para todo tu equipo.</p>
        <ul className="auth__points">
          {PUNTOS.map((punto) => (
            <li key={punto}>✔ {punto}</li>
          ))}
        </ul>
      </div>

      <small className="auth__copy">© {ANIO} Powertronic</small>
    </aside>

    <section className="auth__panel">
      <div className="auth__card">
        <Link to="/" className="auth__back">
          ← Volver al inicio
        </Link>
        <h1 className="auth__title">{titulo}</h1>
        {subtitulo && <p className="auth__subtitle">{subtitulo}</p>}
        {children}
        {pie && <p className="auth__footer">{pie}</p>}
      </div>
    </section>
  </main>
)