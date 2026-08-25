import type { BorradorLibro } from '@/domain/biblioteca/libro'
import type { BorradorEvento } from '@/domain/eventos/evento'
import type { BorradorProducto } from '@/domain/menu/producto'

/**
 * Datos de arranque. Sirven para que la aplicación no se vea vacía en la
 * primera visita y para demostrar el ABM sin tener que cargar todo a mano.
 */

export const PRODUCTOS_SEMILLA: BorradorProducto[] = [
  {
    nombre: 'Yungas Reserva',
    categoria: 'Café de especialidad',
    descripcion: 'Tostado medio, notas de cacao y naranja tardía. Servido en filtro V60.',
    precio: 28,
    origen: 'Caranavi, Bolivia',
    disponible: true,
  },
  {
    nombre: 'Capuchino de la Casa',
    categoria: 'Café clásico',
    descripcion: 'Espresso doble, leche texturizada y una pizca de canela de Ceilán.',
    precio: 22,
    origen: 'Mezcla de la casa',
    disponible: true,
  },
  {
    nombre: 'Té de Rosas y Bergamota',
    categoria: 'Infusiones',
    descripcion: 'Infusión servida en tetera de porcelana, alcanza para dos tazas.',
    precio: 18,
    origen: 'Blend propio',
    disponible: true,
  },
  {
    nombre: 'Tarta de Almendra y Miel',
    categoria: 'Repostería',
    descripcion: 'Receta de 1954, horneada cada mañana en molde de cobre.',
    precio: 24,
    origen: 'Cocina propia',
    disponible: true,
  },
  {
    nombre: 'Sándwich del Bibliotecario',
    categoria: 'Salado',
    descripcion: 'Pan de masa madre, queso curado, nuez y hojas de temporada.',
    precio: 32,
    origen: 'Cocina propia',
    disponible: false,
  },
]

export const LIBROS_SEMILLA: BorradorLibro[] = [
  {
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
    genero: 'Narrativa',
    anio: 1967,
    estante: 'A-01',
    estado: 'Disponible',
    notas: 'Edición conmemorativa donada por la comunidad.',
  },
  {
    titulo: 'Los ríos profundos',
    autor: 'José María Arguedas',
    genero: 'Narrativa',
    anio: 1958,
    estante: 'A-04',
    estado: 'Prestado',
    notas: 'Prestado durante el círculo de lectura andina.',
  },
  {
    titulo: 'Antología poética',
    autor: 'Alejandra Pizarnik',
    genero: 'Poesía',
    anio: 1982,
    estante: 'B-02',
    estado: 'Disponible',
    notas: '',
  },
  {
    titulo: 'El elogio de la sombra',
    autor: "Jun'ichiro Tanizaki",
    genero: 'Ensayo',
    anio: 1933,
    estante: 'C-07',
    estado: 'En restauración',
    notas: 'Lomo despegado, en manos del encuadernador.',
  },
]

export const EVENTOS_SEMILLA: BorradorEvento[] = [
  {
    titulo: 'Círculo de lectura: realismo mágico',
    tipo: 'Círculo de lectura',
    fecha: '2026-09-12',
    hora: '19:00',
    facilitador: 'Renata Salinas',
    cupo: 14,
    inscritos: 9,
    descripcion: 'Segunda sesión sobre Macondo. Traer el ejemplar propio o pedirlo en barra.',
  },
  {
    titulo: 'Cata a ciegas: microlotes de altura',
    tipo: 'Cata de café',
    fecha: '2026-09-20',
    hora: '17:30',
    facilitador: 'Tomás Oporto',
    cupo: 10,
    inscritos: 10,
    descripcion: 'Cinco orígenes, una libreta y ningún nombre a la vista hasta el final.',
  },
  {
    titulo: 'Taller de encuadernación artesanal',
    tipo: 'Taller',
    fecha: '2026-10-03',
    hora: '16:00',
    facilitador: 'Ivonne Rocha',
    cupo: 8,
    inscritos: 3,
    descripcion: 'Costura copta paso a paso. Materiales incluidos en la inscripción.',
  },
]
