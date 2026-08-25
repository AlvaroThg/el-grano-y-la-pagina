import type { AreaDeGestion } from '@/domain/shared/types'

/**
 * Áreas del sistema de gestión (ABM en memoria).
 * Cada entrada alimenta la navegación, el tablero de inicio y las rutas.
 */
export const AREAS: AreaDeGestion[] = [
  {
    clave: 'menu',
    nombre: 'Menú',
    ruta: '/menu',
    descripcion: 'La carta de la casa: cafés de origen, infusiones y repostería del día.',
    icono: '☕',
  },
  {
    clave: 'biblioteca',
    nombre: 'Biblioteca',
    ruta: '/biblioteca',
    descripcion: 'El acervo que prestamos a la comunidad, con estante y estado de cada ejemplar.',
    icono: '📖',
  },
  {
    clave: 'eventos',
    nombre: 'Eventos',
    ruta: '/eventos',
    descripcion: 'Círculos de lectura, catas y talleres, con su facilitador y su cupo.',
    icono: '🕯️',
  },
]
