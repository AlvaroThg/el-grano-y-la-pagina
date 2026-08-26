import type { ClaveDeFoto } from '@/config/imagenes'
import type { AreaDeGestion } from '@/domain/shared/types'

/** Un área del sistema, con la fotografía que la representa en el tablero. */
export interface AreaIlustrada extends AreaDeGestion {
  foto: ClaveDeFoto
}

/**
 * Áreas del sistema de gestión (ABM en memoria).
 * Cada entrada alimenta la navegación, el tablero de inicio y las rutas.
 */
export const AREAS: AreaIlustrada[] = [
  {
    clave: 'menu',
    nombre: 'Menú',
    ruta: '/menu',
    descripcion: 'La carta de la casa: cafés de origen, infusiones y repostería del día.',
    icono: '☕',
    foto: 'pizarraMenu',
  },
  {
    clave: 'biblioteca',
    nombre: 'Biblioteca',
    ruta: '/biblioteca',
    descripcion: 'El acervo que prestamos a la comunidad, con estante y estado de cada ejemplar.',
    icono: '📖',
    foto: 'salon',
  },
  {
    clave: 'eventos',
    nombre: 'Eventos',
    ruta: '/eventos',
    descripcion: 'Círculos de lectura, catas y talleres, con su facilitador y su cupo.',
    icono: '🕯️',
    foto: 'salaEventos',
  },
]
