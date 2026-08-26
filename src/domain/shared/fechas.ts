/**
 * Fecha de calendario en el huso horario de quien usa la aplicación,
 * en formato ISO corto (YYYY-MM-DD).
 *
 * No sirve `toISOString().slice(0, 10)`: ese método convierte a UTC primero.
 * En Bolivia (UTC−4) eso adelanta el día a partir de las 20:00, así que un
 * encuentro de hoy pasaría a compararse contra la fecha de mañana.
 */
export const hoyISO = (referencia: Date = new Date()): string => {
  const anio = referencia.getFullYear()
  const mes = String(referencia.getMonth() + 1).padStart(2, '0')
  const dia = String(referencia.getDate()).padStart(2, '0')
  return `${anio}-${mes}-${dia}`
}
