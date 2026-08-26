import { useMemo, useState } from 'react'
import { Boton } from '@/components/ui/Boton'
import { Buscador } from '@/components/ui/Buscador'
import { DialogoConfirmacion } from '@/components/ui/DialogoConfirmacion'
import { EncabezadoSeccion } from '@/components/ui/EncabezadoSeccion'
import { EstadoVacio } from '@/components/ui/EstadoVacio'
import { Fotografia } from '@/components/ui/Fotografia'
import { Modal } from '@/components/ui/Modal'
import { PanelDeCifras } from '@/components/ui/PanelDeCifras'
import { FormularioProducto } from '@/features/menu/FormularioProducto'
import { LineaDeCarta } from '@/features/menu/LineaDeCarta'
import { FOTOS } from '@/config/imagenes'
import { repositorioProductos } from '@/data/repositorios'
import { CATEGORIAS_PRODUCTO } from '@/domain/menu/producto'
import type { BorradorProducto, CategoriaProducto, Producto } from '@/domain/menu/producto'
import { aBorrador } from '@/domain/shared/entidad'
import { useGestionAbm } from '@/hooks/useGestionAbm'
import { useRepositorio } from '@/hooks/useRepositorio'
import { cn } from '@/lib/cn'
import { formatearPrecio } from '@/lib/formato'

const TODAS = 'Todas las categorías'
type FiltroCategoria = typeof TODAS | CategoriaProducto

/** ABM de la carta: alta, baja, modificación y consulta de los productos. */
export function PaginaMenu() {
  const { items: productos, crear, actualizar, eliminar } = useRepositorio(repositorioProductos)
  const gestion = useGestionAbm<Producto>()

  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState<FiltroCategoria>(TODAS)
  const [soloDisponibles, setSoloDisponibles] = useState(false)

  const visibles = useMemo(() => {
    const termino = busqueda.trim().toLowerCase()

    return productos.filter((producto) => {
      if (categoria !== TODAS && producto.categoria !== categoria) return false
      if (soloDisponibles && !producto.disponible) return false
      if (!termino) return true

      return [producto.nombre, producto.descripcion, producto.origen]
        .join(' ')
        .toLowerCase()
        .includes(termino)
    })
  }, [busqueda, categoria, productos, soloDisponibles])

  /** Agrupamos por categoría para que el listado se lea como una carta impresa. */
  const porCategoria = useMemo(
    () =>
      CATEGORIAS_PRODUCTO.map((nombre) => ({
        nombre,
        lineas: visibles.filter((producto) => producto.categoria === nombre),
      })).filter((grupo) => grupo.lineas.length > 0),
    [visibles],
  )

  const cifras = useMemo(() => {
    const disponibles = productos.filter((producto) => producto.disponible)

    // A propósito promediamos solo lo disponible: es el precio de lo que alguien
    // puede pedir hoy. La etiqueta lo dice para que la cifra no se malinterprete.
    const promedio = disponibles.length
      ? disponibles.reduce((suma, producto) => suma + producto.precio, 0) / disponibles.length
      : 0

    return [
      { etiqueta: 'Líneas en carta', valor: String(productos.length) },
      { etiqueta: 'Disponibles', valor: String(disponibles.length) },
      { etiqueta: 'Agotadas', valor: String(productos.length - disponibles.length) },
      { etiqueta: 'Promedio disponibles', valor: formatearPrecio(promedio) },
    ]
  }, [productos])

  const guardar = (borrador: BorradorProducto) => {
    if (gestion.enEdicion) {
      actualizar(gestion.enEdicion.id, borrador)
    } else {
      crear(borrador)
    }
    gestion.cerrarFormulario()
  }

  const hayFiltrosActivos = Boolean(busqueda.trim()) || categoria !== TODAS || soloDisponibles

  const limpiarFiltros = () => {
    setBusqueda('')
    setCategoria(TODAS)
    setSoloDisponibles(false)
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <EncabezadoSeccion
        eyebrow="Área de gestión · 01"
        titulo="La carta"
        descripcion="Cafés de origen, infusiones y repostería. Cada línea del menú se da de alta, se corrige o se retira desde aquí."
        acciones={<Boton onClick={gestion.abrirAlta}>+ Nueva línea</Boton>}
      />

      <Fotografia
        src={FOTOS.pizarraMenu.src}
        alt={FOTOS.pizarraMenu.alt}
        proporcion="aspect-[16/5]"
        className="mt-8"
      />

      <div className="mt-8">
        <PanelDeCifras cifras={cifras} />
      </div>

      {/* -------------------------------------------------------- Filtros */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Buscador
          valor={busqueda}
          onCambiar={setBusqueda}
          placeholder="Buscar por nombre, descripción u origen…"
          etiqueta="Buscar en la carta"
        />

        <select
          value={categoria}
          aria-label="Filtrar por categoría"
          onChange={(evento) => setCategoria(evento.target.value as FiltroCategoria)}
          className="border border-cafe-claro/40 bg-crema px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-espresso focus:border-laton focus:ring-2 focus:ring-laton/30 focus:outline-none"
        >
          {[TODAS, ...CATEGORIAS_PRODUCTO].map((opcion) => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </select>

        <button
          type="button"
          aria-pressed={soloDisponibles}
          onClick={() => setSoloDisponibles((previo) => !previo)}
          className={cn(
            'border px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors',
            soloDisponibles
              ? 'border-salvia bg-salvia/15 text-salvia'
              : 'border-cafe-claro/40 text-cafe-claro hover:border-espresso hover:text-espresso',
          )}
        >
          Solo disponibles
        </button>

        {hayFiltrosActivos ? (
          <Boton tamano="sm" variante="fantasma" onClick={limpiarFiltros}>
            Limpiar filtros
          </Boton>
        ) : null}
      </div>

      <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-cafe-claro/70">
        Mostrando {visibles.length} de {productos.length} líneas
      </p>

      {/* -------------------------------------------------------- Listado */}
      <div className="mt-6">
        {porCategoria.length === 0 ? (
          <EstadoVacio
            titulo={productos.length === 0 ? 'La carta está vacía' : 'Sin coincidencias'}
            mensaje={
              productos.length === 0
                ? 'Todavía no hay ninguna línea registrada. Empieza dando de alta el primer café de la casa.'
                : 'Ningún producto coincide con la búsqueda o los filtros aplicados. Prueba con otros términos.'
            }
            accion={
              productos.length === 0 ? (
                <Boton onClick={gestion.abrirAlta}>+ Nueva línea</Boton>
              ) : (
                <Boton variante="contorno" onClick={limpiarFiltros}>
                  Limpiar filtros
                </Boton>
              )
            }
          />
        ) : (
          <div className="space-y-12">
            {porCategoria.map((grupo) => (
              <section key={grupo.nombre}>
                <div className="flex items-center gap-4">
                  <h2 className="font-display text-2xl text-espresso">{grupo.nombre}</h2>
                  <span aria-hidden className="h-px flex-1 bg-laton/40" />
                  <span className="font-mono text-[0.65rem] tracking-[0.16em] text-cafe-claro/70">
                    {grupo.lineas.length}
                  </span>
                </div>
                <ul className="mt-2">
                  {grupo.lineas.map((producto) => (
                    <LineaDeCarta
                      key={producto.id}
                      producto={producto}
                      onEditar={gestion.abrirEdicion}
                      onEliminar={gestion.pedirBaja}
                    />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* ------------------------------------------------ Alta / modificación */}
      <Modal
        abierto={gestion.formularioAbierto}
        titulo={gestion.enEdicion ? 'Modificar línea' : 'Nueva línea de carta'}
        subtitulo={
          gestion.enEdicion
            ? `Editando «${gestion.enEdicion.nombre}»`
            : 'Los campos marcados se validan antes de guardar.'
        }
        onCerrar={gestion.cerrarFormulario}
      >
        {/* La `key` remonta el formulario al cambiar de registro y recarga sus valores. */}
        <FormularioProducto
          key={gestion.enEdicion?.id ?? 'alta'}
          inicial={gestion.enEdicion ? aBorrador(gestion.enEdicion) : undefined}
          onGuardar={guardar}
          onCancelar={gestion.cerrarFormulario}
        />
      </Modal>

      {/* ------------------------------------------------------------- Baja */}
      <DialogoConfirmacion
        abierto={gestion.pendienteDeBaja !== null}
        titulo="Dar de baja"
        mensaje="Vas a retirar esta línea de la carta. Desaparecerá del listado y de las cifras del área."
        detalle={gestion.pendienteDeBaja?.nombre}
        textoConfirmar="Dar de baja"
        onCancelar={gestion.cancelarBaja}
        onConfirmar={() => gestion.confirmarBaja(eliminar)}
      />
    </div>
  )
}
