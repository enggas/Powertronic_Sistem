import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './auth.css'

const PantallaCarga = () => (
  <div className="auth-loading" role="status" aria-live="polite">
    <div className="auth-spinner" />
    <span>Verificando tu sesión...</span>
  </div>
)

// Uso:
// <Route element={<RutaProtegida />}> ... </Route>
// <Route element={<RutaProtegida rolesPermitidos={['administrador']} />}> ... </Route>
export const RutaProtegida = ({ rolesPermitidos }) => {
  const { cargando, estaAutenticado, rol } = useAuth()
  const location = useLocation()

  if (cargando) return <PantallaCarga />

  if (!estaAutenticado) {
    return <Navigate to="/login" replace state={{ desde: location }} />
  }

  if (rolesPermitidos?.length && !rolesPermitidos.includes(rol)) {
    return <Navigate to="/panel" replace />
  }

  return <Outlet />
}