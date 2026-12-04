import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { iniciarSesion } from '../services/authService'
import { configuracionSupabaseValida } from '../../../config/supabaseClient'

const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const useLogin = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const destino = location.state?.desde?.pathname ?? '/panel'

  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState('')
  const [enviando, setEnviando] = useState(false)

  const validar = () => {
    const nuevos = {}
    if (!correo.trim()) nuevos.correo = 'Ingresa tu correo.'
    else if (!REGEX_CORREO.test(correo.trim())) nuevos.correo = 'Escribe un correo válido.'
    if (!contrasena) nuevos.contrasena = 'Ingresa tu contraseña.'
    return nuevos
  }

  const cambiarCorreo = (evento) => {
    setCorreo(evento.target.value)
    setErrores((previos) => ({ ...previos, correo: undefined }))
    setErrorGeneral('')
  }

  const cambiarContrasena = (evento) => {
    setContrasena(evento.target.value)
    setErrores((previos) => ({ ...previos, contrasena: undefined }))
    setErrorGeneral('')
  }

  const enviar = async (evento) => {
    evento.preventDefault()
    if (enviando) return

    setErrorGeneral('')

    if (!configuracionSupabaseValida) {
      setErrorGeneral('Falta configurar la conexión con Supabase (archivo .env.local).')
      return
    }

    const nuevos = validar()
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) return

    setEnviando(true)
    try {
      await iniciarSesion(correo, contrasena)
      navigate(destino, { replace: true })
    } catch (error) {
      setErrorGeneral(error.message)
      setContrasena('')
    } finally {
      setEnviando(false)
    }
  }

  return {
    correo,
    contrasena,
    errores,
    errorGeneral,
    enviando,
    destino,
    cambiarCorreo,
    cambiarContrasena,
    enviar,
  }
}