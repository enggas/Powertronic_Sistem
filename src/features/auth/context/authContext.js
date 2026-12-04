
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import {
  supabase,
  configuracionSupabaseValida,
} from '../../../config/supabaseClient'

import { AuthContext } from './authContextValue'

import {
  cerrarSesion,
  obtenerPerfil,
  validarPerfil,
} from '../services/authService'

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null)
  const [perfil, setPerfil] = useState(null)
  const [cargando, setCargando] = useState(true)

  const usuarioActualRef = useRef(null)

  useEffect(() => {
    let activo = true

    // Permitir que la página pública funcione
    // aunque todavía no exista configuración de Supabase.
    if (!configuracionSupabaseValida || !supabase) {
      setSession(null)
      setPerfil(null)
      setCargando(false)

      return () => {
        activo = false
      }
    }

    usuarioActualRef.current = null

    const cargarPerfil = async (sesion) => {
      if (!sesion?.user?.id) {
        if (activo) {
          setPerfil(null)
          setCargando(false)
        }

        return
      }

      try {
        const datos = await obtenerPerfil(sesion.user.id)

        if (!activo) return

        const problema = validarPerfil(datos)

        if (problema) {
          setPerfil(null)

          // Cerrar sesiones que no tengan un perfil válido.
          await cerrarSesion().catch((error) => {
            console.error('Error al cerrar sesión:', error)
          })

          return
        }

        setPerfil(datos)
      } catch (error) {
        console.error(
          'No se pudo cargar el perfil del usuario:',
          error
        )

        if (activo) {
          setPerfil(null)
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((evento, sesion) => {
      if (!activo) return

      setSession(sesion)

      const idNuevo = sesion?.user?.id ?? null

      const mismoUsuario =
        idNuevo !== null &&
        idNuevo === usuarioActualRef.current

      // No volver a consultar el perfil si solamente
      // se ha actualizado el token de autenticación.
      if (evento === 'TOKEN_REFRESHED' || mismoUsuario) {
        return
      }

      usuarioActualRef.current = idNuevo

      setCargando(true)

      // Evitar realizar consultas directamente
      // dentro del callback de Supabase.
      setTimeout(() => {
        if (activo) {
          cargarPerfil(sesion)
        }
      }, 0)
    })

    return () => {
      activo = false
      subscription.unsubscribe()
    }
  }, [])

  const valor = useMemo(() => ({
    session,

    usuario: session?.user ?? null,

    perfil,

    rol: perfil?.rolClave ?? null,

    cargando,

    estaAutenticado: Boolean(session && perfil),

    cerrarSesion,
  }), [session, perfil, cargando])

  return (
    <AuthContext.Provider value={valor}>
      {children}
    </AuthContext.Provider>
  )
}
