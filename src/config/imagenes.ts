/**
 * Fotografías de la casa.
 *
 * Viven en `public/imagenes/`, así que se sirven tal cual desde la raíz sin
 * pasar por el empaquetador. Centralizarlas aquí evita rutas sueltas repartidas
 * por los componentes y deja un único lugar donde renombrar o sustituir.
 */
export const FOTOS = {
  salon: {
    src: '/imagenes/salon.jpg',
    alt: 'Salón de la cafetería con estanterías de libros, sillones de cuero y el cartel con la regla de la casa sobre la barra.',
  },
  salaEventos: {
    src: '/imagenes/sala-eventos.jpg',
    alt: 'Sala de encuentros con sillas de madera dispuestas frente a un atril, rodeada de repisas con libros.',
  },
  pizarraMenu: {
    src: '/imagenes/pizarra-menu.jpg',
    alt: 'Carta impresa de la cafetería junto a una tetera de porcelana, una taza de capuchino y una porción de tarta de almendra.',
  },
} as const

export type ClaveDeFoto = keyof typeof FOTOS
