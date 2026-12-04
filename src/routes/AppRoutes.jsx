import { Routes, Route, Navigate } from 'react-router-dom'
import { LandingPage } from '../features/landing/pages/LandingPage'
import { LoginPage } from '../features/auth/pages/LoginPage'
import { RutaProtegida } from '../features/auth/components/RutaProtegida'
import { PanelPage } from '../features/panel/pages/PanelPage'

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Rutas privadas (cualquier usuario activo con perfil y rol) */}
      <Route element={<RutaProtegida />}>
        <Route path="/panel" element={<PanelPage />} />
      </Route>

      {/* Ejemplo para módulos exclusivos de un rol:
      <Route element={<RutaProtegida rolesPermitidos={['administrador']} />}>
        <Route path="/admin/usuarios" element={<UsuariosPage />} />
      </Route>
      */}

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}