import { useEffect, useMemo, useRef, useState } from 'react'
import { supabase } from '../../../config/supabaseClient'
import { AuthContext } from './authContextValue'
import { cerrarSesion, obtenerPerfil, validarPerfil } from '../services/authService'

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null)
  const [perfil, setPerfil] = useState(null)
  const [cargando, setCargando] = useState(true)
  const usuarioActualRef = useRef(null)

  useEffect(() => {
    let activo = true
    usuarioActualRef.current = null

    const cargarPerfil = async (sesion) => {
      if (!sesion) {
        if (activo) {
          setPerfil(null)
          setCargando(false)
        }
        return
      }

      try {
        const datos = await obtenerPerfil(sesion.user.id)
        if (!activo) return

        if (validarPerfil(datos)) {
          // Sin perfil, cuenta desactivada o rol inactivo: no se permite la sesión
          setPerfil(null)
          cerrarSesion().catch(() => {})
          return
        }
        setPerfil(datos)
      } catch (error) {
        console.error('No se pudo cargar el perfil:', error)
        if (activo) setPerfil(null)
      } finally {
        if (activo) setCargando(false)
      }
    }

    // Supabase recomienda no hacer llamadas async dentro del callback,
    // por eso la carga del perfil se agenda con setTimeout.
    const { data } = supabase.auth.onAuthStateChange((evento, sesion) => {
      if (!activo) return

      setSession(sesion)

      const idNuevo = sesion?.user?.id ?? null
      const mismoUsuario = idNuevo !== null && idNuevo === usuarioActualRef.current
      if (evento === 'TOKEN_REFRESHED' || mismoUsuario) return

      usuarioActualRef.current = idNuevo
      setCargando(true)
      setTimeout(() => cargarPerfil(sesion), 0)
    })

    return () => {
      activo = false
      data.subscription.unsubscribe()
    }
  }, [])

  const valor = useMemo(
    () => ({
      session,
      usuario: session?.user ?? null,
      perfil,
      rol: perfil?.rolClave ?? null,
      cargando,
      estaAutenticado: Boolean(session && perfil),
      cerrarSesion,
    }),
    [session, perfil, cargando],
  )

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}