import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/hooks/useAuth'
import { ETIQUETAS_ROL } from '../../auth/utils/roles'
import { PanelTopBar } from '../components/PanelTopBar'
import { ModuloCard } from '../components/ModuloCard'
import { MODULOS_POR_ROL } from '../data/modulosPorRol'
import '../panel.css'

export const PanelPage = () => {
  const { perfil, rol, cerrarSesion } = useAuth()
  const navigate = useNavigate()
  const [cerrando, setCerrando] = useState(false)

  const modulos = MODULOS_POR_ROL[rol] ?? []
  const rolEtiqueta = ETIQUETAS_ROL[rol] ?? perfil?.rol?.nombre ?? 'Usuario'
  const nombreCompleto = `${perfil?.nombres ?? ''} ${perfil?.apellidos ?? ''}`.trim()

  const manejarSalida = async () => {
    setCerrando(true)
    try {
      await cerrarSesion()
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    } finally {
      navigate('/login', { replace: true })
    }
  }

  return (
    <div className="panel">
      <PanelTopBar
        nombre={nombreCompleto || 'Usuario'}
        rolEtiqueta={rolEtiqueta}
        cerrando={cerrando}
        onCerrarSesion={manejarSalida}
      />

      <main className="panel__main">
        <h1 className="panel__title">Hola, {perfil?.nombres || 'bienvenido'}</h1>
        <p className="panel__subtitle">
          Estos son los módulos disponibles para tu rol de {rolEtiqueta}.
        </p>

        <p className="panel__aviso">
          Iniciaste sesión correctamente. Los módulos se irán habilitando
          conforme se desarrollen.
        </p>

        {modulos.length > 0 ? (
          <section className="panel__grid" aria-label="Módulos disponibles">
            {modulos.map((modulo) => (
              <ModuloCard key={modulo.id} modulo={modulo} />
            ))}
          </section>
        ) : (
          <p className="panel__subtitle">
            Tu rol aún no tiene módulos asignados. Contacta al administrador.
          </p>
        )}
      </main>
    </div>
  )
}