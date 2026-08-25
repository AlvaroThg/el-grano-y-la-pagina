/** Formateadores de presentación. Solo la capa de UI debería usarlos. */

const monedaBoliviana = new Intl.NumberFormat('es-BO', {
  style: 'currency',
  currency: 'BOB',
  minimumFractionDigits: 2,
})

export const formatearPrecio = (valor: number): string => monedaBoliviana.format(valor)

export const formatearFecha = (iso: string): string => {
  const fecha = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(fecha.getTime())) return iso
  return fecha.toLocaleDateString('es-BO', { day: '2-digit', month: 'long', year: 'numeric' })
}

export const formatearFechaCorta = (iso: string): string => {
  const fecha = new Date(iso)
  if (Number.isNaN(fecha.getTime())) return iso
  return fecha.toLocaleDateString('es-BO', { day: '2-digit', month: '2-digit', year: 'numeric' })
}
