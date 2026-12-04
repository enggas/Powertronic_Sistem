# Powertronic

Sistema web de venta, inventario y reparación de equipos. Frontend en React + Vite, backend en Supabase.

## Puesta en marcha

1. `npm install`
2. Crear `.env.local` con:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. En el SQL Editor de Supabase ejecutar, en orden, los scripts de `database/` (01 al 05).
4. `npm run dev`

## Estructura

- `database/`: scripts SQL numerados en orden de ejecución.
- `src/config/`: configuración externa (cliente de Supabase).
- `src/features/<modulo>/`: cada módulo con `components`, `hooks`, `pages`, `services` y `utils`.
- `src/routes/`: definición de rutas de la aplicación.

## Roles

Administrador, Vendedor, Tecnico y Miscelaneo. El rol se lee de `perfiles.rol_id` y define qué ve cada usuario en `/panel`.