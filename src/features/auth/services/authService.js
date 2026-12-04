import { supabase } from '../../../config/supabaseClient'
import { normalizarRol } from '../utils/roles'

const traducirError = (error) => {
  const mensaje = (error?.message ?? '').toLowerCase()

  if (error?.code === 'invalid_credentials' || mensaje.includes('invalid login credentials')) {
    return 'Correo o contraseña incorrectos.'
  }
  if (error?.code === 'email_not_confirmed' || mensaje.includes('email not confirmed')) {
    return 'Tu correo aún no está confirmado.'
  }
  if (error?.status === 429 || error?.code === 'over_request_rate_limit') {
    return 'Demasiados intentos. Espera un momento e inténtalo de nuevo.'
  }
  if (mensaje.includes('failed to fetch') || mensaje.includes('network')) {
    return 'No hay conexión con el servidor. Revisa tu internet.'
  }
  if (mensaje.includes('database error querying schema')) {
    return 'Error en el servidor de autenticación. Contacta al administrador.'
  }
  return 'No se pudo iniciar sesión. Inténtalo de nuevo.'
}

export const obtenerPerfil = async (idAuth) => {
  const { data, error } = await supabase
    .from('perfiles')
    .select('id, nombres, apellidos, telefono, id_sucursal, estado, rol:roles ( id, nombre, estado )')
    .eq('id_auth', idAuth)
    .maybeSingle()

  if (error) throw error
  if (!data) return null

  const rol = Array.isArray(data.rol) ? data.rol[0] : data.rol
  return { ...data, rol: rol ?? null, rolClave: normalizarRol(rol?.nombre) }
}

// Devuelve un mensaje si el perfil no puede usar el sistema, o null si todo está bien
export const validarPerfil = (perfil) => {
  if (!perfil) {
    return 'Tu usuario no tiene un perfil asignado. Contacta al administrador.'
  }
  if (!perfil.estado) {
    return 'Tu cuenta está desactivada. Contacta al administrador.'
  }
  if (!perfil.rol || perfil.rol.estado === false) {
    return 'Tu rol no está activo. Contacta al administrador.'
  }
  return null
}

export const iniciarSesion = async (correo, contrasena) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: correo.trim().toLowerCase(),
    password: contrasena,
  })

  if (error) throw new Error(traducirError(error))

  let perfil
  try {
    perfil = await obtenerPerfil(data.user.id)
  } catch (errorPerfil) {
    console.error('Error al leer el perfil:', errorPerfil)
    await supabase.auth.signOut()
    throw new Error('No se pudo cargar tu perfil. Contacta al administrador.')
  }

  const problema = validarPerfil(perfil)
  if (problema) {
    await supabase.auth.signOut()
    throw new Error(problema)
  }

  return perfil
}

export const cerrarSesion = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}