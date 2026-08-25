import { RepositorioEnMemoria } from '@/data/RepositorioEnMemoria'
import { EVENTOS_SEMILLA, LIBROS_SEMILLA, PRODUCTOS_SEMILLA } from '@/data/semillas'
import type { Libro } from '@/domain/biblioteca/libro'
import type { Evento } from '@/domain/eventos/evento'
import type { Producto } from '@/domain/menu/producto'
import type { Repositorio } from '@/domain/shared/types'

/**
 * Punto único donde se instancian los almacenes de la aplicación.
 *
 * Se exportan tipados como `Repositorio<T>` a propósito: el resto del código
 * no debe saber que por debajo hay un arreglo en memoria.
 */

export const repositorioProductos: Repositorio<Producto> = new RepositorioEnMemoria<Producto>(
  PRODUCTOS_SEMILLA,
)

export const repositorioLibros: Repositorio<Libro> = new RepositorioEnMemoria<Libro>(LIBROS_SEMILLA)

export const repositorioEventos: Repositorio<Evento> = new RepositorioEnMemoria<Evento>(
  EVENTOS_SEMILLA,
)
