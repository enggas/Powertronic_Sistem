const INVENTARIO = {
  id: 'inventario',
  icono: '📦',
  titulo: 'Inventario',
  descripcion: 'Productos, componentes y existencias.',
}

export const MODULOS_POR_ROL = {
  administrador: [
    INVENTARIO,
    { id: 'ventas', icono: '🧾', titulo: 'Ventas', descripcion: 'Facturas y ventas realizadas.' },
    { id: 'compras', icono: '🛒', titulo: 'Compras', descripcion: 'Pedidos a proveedores.' },
    { id: 'reparaciones', icono: '🔧', titulo: 'Reparaciones', descripcion: 'Órdenes y estado de reparación.' },
    { id: 'clientes', icono: '👥', titulo: 'Clientes', descripcion: 'Datos de tus clientes.' },
    { id: 'usuarios', icono: '🔐', titulo: 'Usuarios y roles', descripcion: 'Cuentas del personal y permisos.' },
    { id: 'sucursales', icono: '🏬', titulo: 'Sucursales', descripcion: 'Sedes y encargados.' },
    { id: 'auditoria', icono: '📋', titulo: 'Auditoría', descripcion: 'Historial de cambios del sistema.' },
  ],
  vendedor: [
    { id: 'ventas', icono: '🧾', titulo: 'Ventas y facturación', descripcion: 'Registrar ventas y emitir facturas.' },
    { id: 'clientes', icono: '👥', titulo: 'Clientes', descripcion: 'Datos de tus clientes.' },
    { ...INVENTARIO, titulo: 'Consultar inventario', descripcion: 'Disponibilidad y precios.' },
  ],
  tecnico: [
    { id: 'reparaciones', icono: '🔧', titulo: 'Reparaciones', descripcion: 'Órdenes asignadas y su estado.' },
    { id: 'diagnostico', icono: '🩺', titulo: 'Diagnóstico', descripcion: 'Registrar el diagnóstico de un equipo.' },
    { id: 'componentes', icono: '🧩', titulo: 'Componentes', descripcion: 'Repuestos y piezas disponibles.' },
  ],
  miscelaneo: [
    { id: 'tareas', icono: '✅', titulo: 'Tareas asignadas', descripcion: 'Tus tareas de apoyo operativo.' },
    { ...INVENTARIO, titulo: 'Consultar inventario', descripcion: 'Disponibilidad de productos.' },
  ],
}