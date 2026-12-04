import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthShell } from '../components/authShell'
import { AuthField } from '../components/authField'
import { PasswordToggle } from '../components/PasswordToggle'
import { useAuth } from '../hooks/useAuth'
import { useLogin } from '../hooks/useLogin'

export const LoginPage = () => {
  const { cargando, estaAutenticado } = useAuth()
  const [verContrasena, setVerContrasena] = useState(false)
  const {
    correo,
    contrasena,
    errores,
    errorGeneral,
    enviando,
    destino,
    cambiarCorreo,
    cambiarContrasena,
    enviar,
  } = useLogin()

  // Si ya hay sesión válida, no se muestra el login
  if (!cargando && estaAutenticado) {
    return <Navigate to={destino} replace />
  }

  return (
    <AuthShell
      titulo="Iniciar sesión"
      subtitulo="Ingresa con tu correo y contraseña para acceder al sistema."
      pie="¿Problemas para entrar? Pide ayuda a tu administrador."
    >
      <form onSubmit={enviar} noValidate>
        {errorGeneral && (
          <div className="auth-alert" role="alert">
            {errorGeneral}
          </div>
        )}

        <AuthField
          id="correo"
          label="Correo electrónico"
          type="email"
          value={correo}
          onChange={cambiarCorreo}
          error={errores.correo}
          autoComplete="email"
          inputMode="email"
          placeholder="nombre@empresa.com"
          disabled={enviando}
        />

        <AuthField
          id="contrasena"
          label="Contraseña"
          type={verContrasena ? 'text' : 'password'}
          value={contrasena}
          onChange={cambiarContrasena}
          error={errores.contrasena}
          autoComplete="current-password"
          placeholder="Tu contraseña"
          disabled={enviando}
          accion={
            <PasswordToggle
              visible={verContrasena}
              onToggle={() => setVerContrasena((valor) => !valor)}
            />
          }
        />

        <button type="submit" className="auth-btn" disabled={enviando}>
          {enviando && <span className="auth-spinner" aria-hidden="true" />}
          {enviando ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
    </AuthShell>
  )
}