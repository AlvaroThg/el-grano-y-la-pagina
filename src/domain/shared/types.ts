/**
 * Contratos compartidos por todas las áreas del sistema.
 *
 * Esta capa es TypeScript puro: no conoce React, ni el DOM, ni cómo se
 * persisten los datos. Eso permite que las reglas de negocio se prueben
 * y se reutilicen aunque mañana cambiemos de framework o de almacenamiento.
 */

/** Toda entidad gestionable por el ABM tiene identidad y trazabilidad. */
export interface Entidad {
  id: string
  creadoEn: string
  actualizadoEn: string
}

/** Datos que el usuario escribe en un formulario, sin los campos de sistema. */
export type Borrador<T extends Entidad> = Omit<T, keyof Entidad>

/** Errores de validación indexados por el campo que los produjo. */
export type ErroresDeValidacion<T> = Partial<Record<keyof T, string>>

/** Resultado de validar un borrador antes de darlo de alta o modificarlo. */
export interface ResultadoValidacion<T> {
  valido: boolean
  errores: ErroresDeValidacion<T>
}

/**
 * Puerto de persistencia. La aplicación depende de esta interfaz, no de la
 * implementación concreta; hoy guardamos en memoria y mañana podría ser una
 * API REST sin tocar una sola línea de la interfaz de usuario.
 */
export interface Repositorio<T extends Entidad> {
  listar(): T[]
  obtener(id: string): T | undefined
  crear(borrador: Borrador<T>): T
  actualizar(id: string, cambios: Partial<Borrador<T>>): T | undefined
  eliminar(id: string): boolean
  suscribir(escucha: (items: T[]) => void): () => void
}

/** Descriptor de un área de gestión, usado por la navegación y el tablero. */
export interface AreaDeGestion {
  clave: string
  nombre: string
  ruta: string
  descripcion: string
  icono: string
}
