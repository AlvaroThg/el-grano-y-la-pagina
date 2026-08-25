/** Utilidades de validación reutilizadas por las tres áreas del ABM. */

export const requerido = (valor: unknown, campo = 'Este campo'): string | undefined =>
  typeof valor === 'string' && valor.trim().length > 0 ? undefined : `${campo} es obligatorio.`

export const longitudMinima = (valor: string, minimo: number, campo = 'Este campo') =>
  valor.trim().length >= minimo ? undefined : `${campo} necesita al menos ${minimo} caracteres.`

export const longitudMaxima = (valor: string, maximo: number, campo = 'Este campo') =>
  valor.trim().length <= maximo ? undefined : `${campo} no puede superar ${maximo} caracteres.`

export const numeroPositivo = (valor: number, campo = 'Este valor') =>
  Number.isFinite(valor) && valor > 0 ? undefined : `${campo} debe ser mayor a cero.`

export const enteroNoNegativo = (valor: number, campo = 'Este valor') =>
  Number.isInteger(valor) && valor >= 0 ? undefined : `${campo} debe ser un entero mayor o igual a cero.`

export const rangoDeAnio = (valor: number, campo = 'El año') => {
  const anioActual = new Date().getFullYear()
  return Number.isInteger(valor) && valor >= 1400 && valor <= anioActual
    ? undefined
    : `${campo} debe estar entre 1400 y ${anioActual}.`
}

export const fechaValida = (valor: string, campo = 'La fecha') =>
  valor && !Number.isNaN(Date.parse(valor)) ? undefined : `${campo} no es válida.`

/** Descarta las claves sin error para quedarnos solo con lo que falló. */
export const compactarErrores = <T,>(
  candidatos: Partial<Record<keyof T, string | undefined>>,
): Partial<Record<keyof T, string>> => {
  const errores: Partial<Record<keyof T, string>> = {}
  for (const [campo, mensaje] of Object.entries(candidatos)) {
    if (mensaje) errores[campo as keyof T] = mensaje as string
  }
  return errores
}
