export const ROLES = {
  ADMINISTRADOR: 'administrador',
  VENDEDOR: 'vendedor',
  TECNICO: 'tecnico',
  MISCELANEO: 'miscelaneo',
}

export const ETIQUETAS_ROL = {
  administrador: 'Administrador',
  vendedor: 'Vendedor',
  tecnico: 'Técnico',
  miscelaneo: 'Misceláneo',
}

// "Técnico", "tecnico " y "TECNICO" se convierten todos en "tecnico"
export const normalizarRol = (nombre) =>
  (nombre ?? '')
    .toString()
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')